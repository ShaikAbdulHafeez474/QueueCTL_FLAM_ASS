import { readJSON, writeJSON } from './storage.js';

export class FileAdapter {
  constructor(filePath) {
    this.filePath = filePath;
  }
  async read(defaultValue = []) {
    return await readJSON(this.filePath, defaultValue);
  }
  async write(data) {
    return await writeJSON(this.filePath, data);
  }
}
