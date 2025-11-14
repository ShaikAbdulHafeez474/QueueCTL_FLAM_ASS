import { Command } from 'commander';
import JobManager from '../../core/jobManager.js';
import chalk from 'chalk';

const cmd = new Command('status')
  .description('Show summary of all job states & active workers')
  .action(async () => {
    try {
      const summary = await JobManager.getSummary();
      console.log(chalk.cyan('\n Job Status Summary'));
      console.table(summary);
    } catch (err) {
      console.error(chalk.red(' Failed to get status:'), err.message);
      process.exitCode = 2;
    }
  });

export default cmd;
