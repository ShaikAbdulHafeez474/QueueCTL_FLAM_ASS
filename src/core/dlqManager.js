import { readJSON, writeJSON } from '../db/storage.js';
import path from 'path';
import { fileURLToPath } from 'url';
import JobManager from './jobManager.js';
import { JOB_STATES } from '../utils/constants.js';
import { logInfo } from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DLQ_FILE = path.join(__dirname, '../../data/dlq.json');

async function readDLQ() {
  return await readJSON(DLQ_FILE, []);
}
async function writeDLQ(rows) {
  return await writeJSON(DLQ_FILE, rows);
}

const DLQManager = {
  async addToDLQ(job) {
    const dlq = await readDLQ();
    if (!dlq.find((j) => j.id === job.id)) {
      dlq.push({ ...job, moved_to_dlq_at: new Date().toISOString() });
      await writeDLQ(dlq);
      logInfo(`Job ${job.id} written to DLQ`);
    }
  },

  async listDLQ() {
    return await readDLQ();
  },

  async retryJob(jobId) {
    const dlq = await readDLQ();
    const idx = dlq.findIndex((j) => j.id === jobId);
    if (idx === -1) throw new Error(`Job ${jobId} not in DLQ`);
    const [job] = dlq.splice(idx, 1);
    await writeDLQ(dlq);
    job.state = JOB_STATES.PENDING;
    job.attempts = 0;
    job.updated_at = new Date().toISOString();
    await JobManager.addJob(job);
    logInfo(`DLQ job ${jobId} moved back to queue`);
  },
};

export default DLQManager;
