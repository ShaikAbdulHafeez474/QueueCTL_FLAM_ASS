import fs from 'fs/promises';
import JobManager from '../src/core/jobManager.js';
import WorkerManager from '../src/core/workerManager.js';

const JOB_FILE = './data/jobs.json';

beforeEach(async () => {
  await fs.writeFile(JOB_FILE, '[]', 'utf-8');
});

test('worker processes a successful job', async () => {
  const job = {
    id: 'wjob1',
    command: 'echo ok',
    state: 'pending',
    attempts: 0,
    max_retries: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  await JobManager.addJob(job);
  // start one worker and let it run briefly
  const p = WorkerManager.startWorkers(1);
  // wait some time for job to process
  await new Promise((r) => setTimeout(r, 1500));
  await WorkerManager.stopWorkers();
  await p;
  const jobs = await JobManager.listJobs('completed');
  expect(jobs.length).toBe(1);
});
