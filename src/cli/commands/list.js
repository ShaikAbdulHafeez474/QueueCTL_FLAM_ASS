import { Command } from 'commander';
import JobManager from '../../core/jobManager.js';
import { printTable, handleCLIError } from '../utils.js';

const cmd = new Command('list')
  .description('List jobs by state')
  .option('--state <state>', 'Filter by state (pending, processing, completed, failed, dead)')
  .action(async (opts) => {
    try {
      const jobs = await JobManager.listJobs(opts.state || null);
      printTable(jobs, opts.state ? `Jobs (${opts.state})` : 'Jobs (all)');
    } catch (err) {
      handleCLIError(err, 'Failed to list jobs');
      process.exitCode = 2;
    }
  });

export default cmd;
