import { Command } from 'commander';
import WorkerManager from '../../core/workerManager.js';
import chalk from 'chalk';

const command = new Command('worker').description('Manage worker processes');

command
  .command('start')
  .option('--count <n>', 'number of workers', '1')
  .action(async (opts) => {
    const count = parseInt(opts.count, 10) || 1;
    console.log(chalk.cyan(`Starting ${count} worker(s)...`));
    WorkerManager.startWorkers(count).catch((e) => {
      console.error(chalk.red('Worker error:'), e.message);
      process.exit(1);
    });
  });

command
  .command('stop')
  .description('Stop all running workers gracefully')
  .action(async () => {
    console.log(chalk.cyan('Stopping workers...'));
    await WorkerManager.stopWorkers();
  });

export default command;
