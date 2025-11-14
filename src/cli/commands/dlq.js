import { Command } from 'commander';
import DLQManager from '../../core/dlqManager.js';
import { printTable, handleCLIError } from '../utils.js';

const cmd = new Command('dlq').description('Dead Letter Queue management');

cmd
  .command('list')
  .description('List DLQ jobs')
  .action(async () => {
    try {
      const jobs = await DLQManager.listDLQ();
      printTable(jobs, 'DLQ Jobs');
    } catch (err) {
      handleCLIError(err, 'Failed to list DLQ');
      process.exitCode = 2;
    }
  });

cmd
  .command('retry <jobId>')
  .description('Retry a job from DLQ (moves it back to pending)')
  .action(async (jobId) => {
    try {
      await DLQManager.retryJob(jobId);
      console.log(`Job ${jobId} retried (moved to queue).`);
    } catch (err) {
      handleCLIError(err, 'Failed to retry DLQ job');
      process.exitCode = 2;
    }
  });

export default cmd;
