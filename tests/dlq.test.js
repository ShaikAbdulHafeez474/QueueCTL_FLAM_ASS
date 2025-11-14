import fs from 'fs/promises';
import DLQManager from '../src/core/dlqManager.js';

const DLQ_FILE = './data/dlq.json';

beforeEach(async () => {
  await fs.writeFile(DLQ_FILE, '[]', 'utf-8');
});

test('add and list dlq', async () => {
  const job = { id: 'dead-job-1', command: 'fail', state: 'dead' };
  await DLQManager.addToDLQ(job);
  const dlq = await DLQManager.listDLQ();
  expect(dlq.length).toBe(1);
});
