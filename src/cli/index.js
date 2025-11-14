import { Command } from 'commander';
import enqueue from './commands/enqueue.js';
import worker from './commands/worker.js';
import status from './commands/status.js';
import list from './commands/list.js';
import dlq from './commands/dlq.js';
import config from './commands/config.js';

const program = new Command();

program.name('queuectl').description('CLI-based background job queue system').version('1.0.0');

program.addCommand(enqueue);
program.addCommand(worker);
program.addCommand(status);
program.addCommand(list);
program.addCommand(dlq);
program.addCommand(config);

program.parseAsync(process.argv).catch((err) => {
  console.error('CLI error:', err);
  process.exit(1);
});
