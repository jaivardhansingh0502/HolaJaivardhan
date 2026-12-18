let soundEnabled = true;
let sharedAudioCtx: AudioContext | null = null;

export function setSoundEnabled(next: boolean): void {
  soundEnabled = next;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function getAudioContext(): AudioContext | null {
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!sharedAudioCtx && AudioCtor) {
      sharedAudioCtx = new AudioCtor();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function playPop(freq = 520): void {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.55, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.055, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.065);
  } catch {
    // Ignore autoplay blocks prior to user gesture
  }
}

export function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
