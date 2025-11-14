import { readJSON, writeJSON } from '../db/storage.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { JOB_STATES } from '../utils/constants.js';
import { logInfo } from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const JOB_FILE = path.join(__dirname, '../../data/jobs.json');

async function readJobs() {
  return await readJSON(JOB_FILE, []);
}
async function writeJobs(jobs) {
  await writeJSON(JOB_FILE, jobs);
}

const JobManager = {
  async addJob(job) {
    const jobs = await readJobs();
    jobs.push(job);
    await writeJobs(jobs);
    logInfo(`Job ${job.id} added`);
  },

  async updateJob(jobId, updates) {
    const jobs = await readJobs();
    const idx = jobs.findIndex((j) => j.id === jobId);
    if (idx === -1) throw new Error(`Job ${jobId} not found`);
    jobs[idx] = { ...jobs[idx], ...updates, updated_at: new Date().toISOString() };
    await writeJobs(jobs);
  },

  async getNextPendingJob() {
    const jobs = await readJobs();
    // find first pending job and lock it by changing state to processing immediately
    const idx = jobs.findIndex((j) => j.state === JOB_STATES.PENDING);
    if (idx === -1) return null;
    const job = jobs[idx];
    jobs[idx] = { ...job, state: JOB_STATES.PENDING }; // do not mark processing here; worker will mark
    await writeJobs(jobs);
    return job;
  },

  async listJobs(state = null) {
    const jobs = await readJobs();
    if (!state) return jobs;
    return jobs.filter((j) => j.state === state);
  },

  async getSummary() {
    const jobs = await readJobs();
    return {
      total: jobs.length,
      pending: jobs.filter((j) => j.state === JOB_STATES.PENDING).length,
      processing: jobs.filter((j) => j.state === JOB_STATES.PROCESSING).length,
      completed: jobs.filter((j) => j.state === JOB_STATES.COMPLETED).length,
      failed: jobs.filter((j) => j.state === JOB_STATES.FAILED).length,
      dead: jobs.filter((j) => j.state === JOB_STATES.DEAD).length,
    };
  },
};

export default JobManager;
