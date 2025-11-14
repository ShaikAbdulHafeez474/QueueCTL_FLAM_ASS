import { readJSON, writeJSON } from '../db/storage.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CONFIG_FILE = path.join(__dirname, '../../data/config.json');

async function readConfig() {
  return await readJSON(CONFIG_FILE, { max_retries: 3, backoff_base: 2 });
}
async function writeConfig(cfg) {
  return await writeJSON(CONFIG_FILE, cfg);
}

const ConfigManager = {
  async getConfig(key = null) {
    const cfg = await readConfig();
    if (!key) return cfg;
    return cfg[key];
  },

  async setConfig(key, value) {
    const cfg = await readConfig();
    // try numeric
    const num = Number(value);
    cfg[key] = Number.isNaN(num) ? value : num;
    await writeConfig(cfg);
  },
};

export default ConfigManager;
