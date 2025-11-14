import fs from 'fs/promises';
import JobManager from '../src/core/jobManager.js';

const JOB_FILE = './data/jobs.json';

beforeEach(async () => {
  await fs.writeFile(JOB_FILE, '[]', 'utf-8');
});

test('enqueue adds a job', async () => {
  const job = {
    id: 'test-job-1',
    command: 'echo hello',
    state: 'pending',
    attempts: 0,
    max_retries: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  await JobManager.addJob(job);
  const jobs = await JobManager.listJobs();
  expect(jobs.length).toBe(1);
  expect(jobs[0].id).toBe('test-job-1');
});
