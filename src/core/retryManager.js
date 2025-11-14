import JobManager from './jobManager.js';
import DLQManager from './dlqManager.js';
import ConfigManager from './configManager.js';
import { JOB_STATES } from '../utils/constants.js';
import { getBackoffDelay, sleep } from '../utils/time.js';
import { logInfo, logError } from '../utils/logger.js';

const RetryManager = {
  async handleFailure(job, workerId) {
    const cfg = await ConfigManager.getConfig();
    const base = cfg.backoff_base || 2;
    const maxRetries = job.max_retries ?? cfg.max_retries ?? 3;
    const attempts = (job.attempts || 0) + 1;

    if (attempts > maxRetries) {
      await JobManager.updateJob(job.id, { state: JOB_STATES.DEAD, attempts });
      await DLQManager.addToDLQ({ ...job, attempts });
      logError(`Job ${job.id} moved to DLQ after ${attempts} attempts`);
      return;
    }

    await JobManager.updateJob(job.id, { state: JOB_STATES.FAILED, attempts });
    const delay = getBackoffDelay(base, attempts);
    logInfo(`Will retry job ${job.id} in ${delay / 1000}s (attempt ${attempts}/${maxRetries})`);
    await sleep(delay);
    // set back to pending to be picked up again
    await JobManager.updateJob(job.id, { state: JOB_STATES.PENDING });
  },
};

export default RetryManager;
