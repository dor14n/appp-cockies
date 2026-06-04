/**
 * Plays a luxurious double-chime sound using Web Audio API to signal timer completion.
 * Designed to sound like a premium high-end baking oven or fancy culinary timer.
 */
export function playChime() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    
    // First note (D5) - sweet and resonant
    const playNote = (frequency: number, startTime: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = 'triangle'; // Mellower than a sine wave, warmer
      osc.frequency.setValueAtTime(frequency, startTime);
      
      gainNode.gain.setValueAtTime(0.3, startTime);
      // Exponential decay
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    // Play sweet chime chord
    playNote(587.33, ctx.currentTime, 1.2); // D5
    playNote(880.00, ctx.currentTime + 0.15, 1.0); // A5 (creates a beautiful harmonious major fifth chord)
  } catch (error) {
    console.warn("AudioContext block by browser auto-play policy or not supported:", error);
  }
}
