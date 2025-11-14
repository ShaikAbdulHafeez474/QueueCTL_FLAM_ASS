import { Command } from 'commander';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs/promises';
import chalk from 'chalk';
import JobManager from '../../core/jobManager.js';

const command = new Command('enqueue')
  .description('Add a new job to the queue')
  .argument('<input...>', 'Job command, JSON string, or file path')
  .action(async (inputParts) => {
    try {
      let jobData = inputParts.join(' ');
      let job = null;

      if (jobData.endsWith('.json')) {
        const content = await fs.readFile(jobData, 'utf-8');
        job = JSON.parse(content);
      }
   
      else if (jobData.trim().startsWith('{')) {
        job = JSON.parse(jobData);
      }
     
      else {
        job = { command: jobData };
      }

     
      job.id = job.id || uuidv4();
      job.state = 'pending';
      job.attempts = 0;
      job.max_retries = job.max_retries || 3;
      job.created_at = new Date().toISOString();
      job.updated_at = job.created_at;

      await JobManager.addJob(job);
      console.log(chalk.green(`Job ${job.id} enqueued successfully!`));
    } catch (err) {
      console.error(chalk.red(` Failed to enqueue job:`), err.message);
      process.exitCode = 1;
    }
  });

export default command;
