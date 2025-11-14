import fs from 'fs/promises';
import JobManager from '../src/core/jobManager.js';
import RetryManager from '../src/core/retryManager.js';

const JOB_FILE = './data/jobs.json';

beforeEach(async () => {
  await fs.writeFile(JOB_FILE, '[]', 'utf-8');
});

test('retry increases attempts and eventually fails or moves to DLQ', async () => {
  const job = {
    id: 'rjob1',
    command: 'nonexistentcommand',
    state: 'pending',
    attempts: 0,
    max_retries: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  await JobManager.addJob(job);
  // simulate a failure handling
  await RetryManager.handleFailure(job, 1);
  const failed = await JobManager.listJobs('failed');
  expect(failed[0].attempts).toBe(1);
});
