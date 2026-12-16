// App settings, persisted in the webview's localStorage (shared by all windows).

const BACKUP_KEY = "backupOnSave";

/** write a .bak-<timestamp> copy before overwriting a showfile; on unless turned off */
export function backupOnSave(): boolean {
  try {
    return localStorage.getItem(BACKUP_KEY) !== "false";
  } catch {
    return true;
  }
}

export function setBackupOnSave(on: boolean) {
  try {
    localStorage.setItem(BACKUP_KEY, String(on));
  } catch {}
}
