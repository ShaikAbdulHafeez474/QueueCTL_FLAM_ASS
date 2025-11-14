import chalk from 'chalk';

export function printTable(jobs, title = 'Jobs') {
  if (!jobs || jobs.length === 0) {
    console.log(chalk.yellow(`No ${title.toLowerCase()} found.`));
    return;
  }
  const data = jobs.map((j) => ({
    id: j.id,
    command: j.command,
    state: j.state,
    attempts: j.attempts,
    max_retries: j.max_retries,
    created_at: j.created_at,
    updated_at: j.updated_at,
  }));
  console.log(chalk.cyan(`\n ${title}`));
  console.table(data);
}

export function handleCLIError(err, msg = 'An error occurred') {
  console.error(chalk.red(`${msg}:`), err.message || err);
}
