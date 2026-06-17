export const MUTE_KEY = 'appMuted';

export function getMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false');
  } catch {}
  try {
    window.dispatchEvent(new CustomEvent('app-mute-changed', { detail: { muted } }));
  } catch {}
}

export function addMuteListener(fn: (muted: boolean) => void) {
  const handler = (e: Event) => {
    // @ts-ignore
    fn((e as CustomEvent).detail?.muted ?? false);
  };
  window.addEventListener('app-mute-changed', handler as EventListener);
  return () => window.removeEventListener('app-mute-changed', handler as EventListener);
}
