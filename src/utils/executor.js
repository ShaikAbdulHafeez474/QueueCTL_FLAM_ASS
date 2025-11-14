import { exec } from 'child_process';
import { promisify } from 'util';
const execAsync = promisify(exec);

export async function executeCommand(command) {
  try {
    const { stdout, stderr } = await execAsync(command, { timeout: 60_000 });
    return { success: true, output: stdout?.trim(), error: stderr?.trim() };
  } catch (err) {
    
    return { success: false, error: err.message || String(err) };
  }
}
