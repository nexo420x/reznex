/**
 * Reznex Audio & Haptic Feedback System
 * Synthetic Web Audio API + Navigator Vibrate API
 * Zero external assets, ultra lightweight, client-side only.
 */

export type HapticType = 'click' | 'vote' | 'send' | 'success' | 'error' | 'toggle';

const STORAGE_KEY = 'reznex_haptics_enabled';
const EVENT_KEY = 'reznex_haptics_changed';

export function isHapticsEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const val = localStorage.getItem(STORAGE_KEY);
  return val !== 'false';
}

export function setHapticsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
  window.dispatchEvent(new CustomEvent(EVENT_KEY, { detail: enabled }));
}

export function toggleHaptics(): boolean {
  const current = isHapticsEnabled();
  const next = !current;
  setHapticsEnabled(next);
  if (next) {
    triggerHaptic('success');
  }
  return next;
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!sharedAudioCtx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        sharedAudioCtx = new AudioCtxClass();
      }
    }
    if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch (e) {
    return null;
  }
}

export function triggerHaptic(type: HapticType = 'click'): void {
  if (typeof window === 'undefined') return;
  if (!isHapticsEnabled()) return;

  // 1. Mobile Vibration Haptics
  if ('vibrate' in navigator && typeof navigator.vibrate === 'function') {
    try {
      switch (type) {
        case 'click':
          navigator.vibrate(8);
          break;
        case 'toggle':
          navigator.vibrate(12);
          break;
        case 'vote':
          navigator.vibrate([10, 25, 15]);
          break;
        case 'send':
          navigator.vibrate([12, 20, 12]);
          break;
        case 'success':
          navigator.vibrate([15, 30, 20, 30, 45]);
          break;
        case 'error':
          navigator.vibrate([35, 45, 35]);
          break;
      }
    } catch (e) {
      // Ignore vibration error on unsupported hardware
    }
  }

  // 2. Synthetic Web Audio UI Feedback
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click' || type === 'toggle') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(type === 'click' ? 784 : 880, now); // G5 or A5
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'vote') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.06); // E5
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'send') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now); // A4
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.07); // A5
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'success') {
      // 3-note arpeggio (C5 -> E5 -> G5)
      const notes = [523.25, 659.25, 784.00];
      notes.forEach((freq, idx) => {
        const noteOsc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        noteOsc.type = 'sine';
        noteOsc.frequency.setValueAtTime(freq, now + idx * 0.05);
        noteGain.gain.setValueAtTime(0.03, now + idx * 0.05);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.1);
        noteOsc.connect(noteGain);
        noteGain.connect(ctx.destination);
        noteOsc.start(now + idx * 0.05);
        noteOsc.stop(now + idx * 0.05 + 0.1);
      });
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    }
  } catch (e) {
    // Ignore audio playback restriction
  }
}

