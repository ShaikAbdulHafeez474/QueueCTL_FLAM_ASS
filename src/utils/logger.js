import chalk from 'chalk';

function ts() {
  return new Date().toISOString();
}

export const logInfo = (msg) => console.log(chalk.blue(`[${ts()}] [INFO] ${msg}`));
export const logSuccess = (msg) => console.log(chalk.green(`[${ts()}] [OK] ${msg}`));
export const logError = (msg) => console.error(chalk.red(`[${ts()}] [ERR] ${msg}`));
export const logWarn = (msg) => console.warn(chalk.yellow(`[${ts()}] [WARN] ${msg}`));
