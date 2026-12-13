// Lightweight synthesized UI click feedback via Web Audio API (opt-in only)

let sharedAudioContext: AudioContext | null = null;

export function playUiClick(enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!sharedAudioContext) {
      sharedAudioContext = new AudioCtx();
    }
    if (sharedAudioContext.state === 'suspended') {
      void sharedAudioContext.resume();
    }

    const now = sharedAudioContext.currentTime;
    const oscillator = sharedAudioContext.createOscillator();
    const gain = sharedAudioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.exponentialRampToValueAtTime(240, now + 0.035);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    oscillator.connect(gain);
    gain.connect(sharedAudioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.04);
  } catch {
    // Ignore blocked audio contexts cleanly
  }
}
