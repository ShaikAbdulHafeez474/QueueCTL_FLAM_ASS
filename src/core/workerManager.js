import JobManager from './jobManager.js';
import RetryManager from './retryManager.js';
import DLQManager from './dlqManager.js';
import ConfigManager from './configManager.js';
import { executeCommand } from '../utils/executor.js';
import { JOB_STATES } from '../utils/constants.js';
import { logInfo, logSuccess, logError } from '../utils/logger.js';
import { sleep } from '../utils/time.js';

let workers = [];
let stopFlag = false;

async function processJob(workerId, job) {
  try {
    logInfo(`Worker ${workerId} picked job ${job.id}`);
    await JobManager.updateJob(job.id, { state: JOB_STATES.PROCESSING });

    const res = await executeCommand(job.command);
    if (res.success) {
      await JobManager.updateJob(job.id, { state: JOB_STATES.COMPLETED });
      logSuccess(`Worker ${workerId} completed job ${job.id}`);
    } else {
      logError(`Worker ${workerId} job ${job.id} failed: ${res.error}`);
      await RetryManager.handleFailure(job, workerId);
    }
  } catch (err) {
    logError(`Worker ${workerId} processJob error: ${err.message}`);
  }
}

async function workerLoop(id) {
  while (!stopFlag) {
    const job = await JobManager.getNextPendingJob();
    if (job) {
      await processJob(id, job);
    } else {
      await sleep(1000);
    }
  }
  logInfo(`Worker ${id} stopped`);
}

const WorkerManager = {
  async startWorkers(count = 1) {
    stopFlag = false;
    workers = [];
    for (let i = 0; i < count; i++) {
      const p = workerLoop(i + 1);
      workers.push(p);
    }
    
    return Promise.allSettled(workers);
  },

  async stopWorkers() {
    stopFlag = true;
    
    await sleep(1200);
  },
};

export default WorkerManager;
