import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { ESLint } from 'eslint';

const root = fileURLToPath(new URL('../', import.meta.url));
const configPath = path.join(root, 'tsconfig.app.json');
const config = ts.readConfigFile(configPath, ts.sys.readFile);

if (config.error) {
  console.error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'));
  process.exit(1);
}

const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root, undefined, configPath);
const program = ts.createProgram(parsed.fileNames, parsed.options);
const sourceRoot = `${path.resolve(root, 'src')}${path.sep}`;
const files = program.getSourceFiles()
  .filter((source) => !source.isDeclarationFile && path.resolve(source.fileName).startsWith(sourceRoot))
  .map((source) => path.resolve(source.fileName));

const eslint = new ESLint({ cwd: root });
const results = await eslint.lintFiles(files);
const formatter = await eslint.loadFormatter('stylish');
const output = formatter.format(results);

if (output) console.log(output);
const errors = results.reduce((sum, result) => sum + result.errorCount, 0);
const warnings = results.reduce((sum, result) => sum + result.warningCount, 0);
console.log(`Checked ${files.length} application source files: ${errors} errors, ${warnings} warnings.`);
if (errors > 0) process.exitCode = 1;
