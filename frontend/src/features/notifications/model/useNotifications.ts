import { useEffect, useCallback } from 'react';
import { notificationService } from './notification.service';
import { useNotificationStore } from '@/app/store/notificationStore';

export const useNotifications = () => {
  const notifications = useNotificationStore((state) => state.notifications);
  const unreadCount = useNotificationStore((state) => state.unreadCount);
  const stats = useNotificationStore((state) => state.stats);
  const isOpen = useNotificationStore((state) => state.isOpen);
  const isLoading = useNotificationStore((state) => state.isLoading);
  const error = useNotificationStore((state) => state.error);
  const setLoading = useNotificationStore((state) => state.setLoading);
  const setError = useNotificationStore((state) => state.setError);
  const setNotifications = useNotificationStore((state) => state.setNotifications);
  const setStats = useNotificationStore((state) => state.setStats);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationStore((state) => state.markAllAsRead);
  const removeNotification = useNotificationStore((state) => state.removeNotification);
  const toggleOpen = useNotificationStore((state) => state.toggleOpen);
  const setOpen = useNotificationStore((state) => state.setOpen);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [notifications, stats] = await Promise.all([
        notificationService.getAll(),
        notificationService.getStats(),
      ]);
      setNotifications(notifications);
      setStats(stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load notifications');
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setNotifications, setStats]);

  const handleMarkAsRead = useCallback(async (id: string) => {
    try {
      await notificationService.markAsRead(id);
      markAsRead(id);
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  }, [markAsRead]);

  const handleMarkAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead();
      markAllAsRead();
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  }, [markAllAsRead]);

  const handleDelete = useCallback(async (id: string) => {
    try {
      await notificationService.deleteNotification(id);
      removeNotification(id);
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  }, [removeNotification]);

  // Fetch on mount
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Poll for new notifications every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  return {
    notifications,
    unreadCount,
    stats,
    isOpen,
    isLoading,
    error,
    toggleOpen,
    setOpen,
    markAsRead: handleMarkAsRead,
    markAllAsRead: handleMarkAllAsRead,
    deleteNotification: handleDelete,
    refresh: fetchNotifications,
  };
};
