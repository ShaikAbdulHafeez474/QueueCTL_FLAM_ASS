import { Command } from 'commander';
import ConfigManager from '../../core/configManager.js';
import chalk from 'chalk';

const cmd = new Command('config').description('Manage configuration');

cmd
  .command('set <key> <value>')
  .action(async (key, value) => {
    try {
      await ConfigManager.setConfig(key, value);
      console.log(chalk.green(` Set ${key} = ${value}`));
    } catch (err) {
      console.error(chalk.red('Failed to set config:'), err.message);
      process.exitCode = 2;
    }
  });

cmd
  .command('get [key]')
  .action(async (key) => {
    try {
      const cfg = await ConfigManager.getConfig(key || null);
      console.log(cfg);
    } catch (err) {
      console.error(chalk.red('Failed to get config:'), err.message);
      process.exitCode = 2;
    }
  });

export default cmd;
