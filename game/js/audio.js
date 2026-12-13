// GALEDECK audio: synthesized WebAudio only, no files, no network.
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function playTone(freq, dur, type, vol, slideTo) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
  gain.gain.setValueAtTime(vol || 0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}
function playNoiseBurst(dur, vol, lowpass) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  const len = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = audioCtx.createBufferSource(); src.buffer = buf;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = lowpass || 1800;
  const gain = audioCtx.createGain(); gain.gain.value = vol || 0.15;
  src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
  src.start(t);
}
function sfxCard() { playNoiseBurst(0.09, 0.10, 3200); playTone(660, 0.08, 'triangle', 0.05, 880); }
function sfxSlash() { playNoiseBurst(0.16, 0.20, 4200); playTone(1200, 0.14, 'sawtooth', 0.05, 240); }
function sfxBlock() { playTone(210, 0.16, 'square', 0.08, 150); playNoiseBurst(0.08, 0.08, 900); }
function sfxThunder() { playNoiseBurst(0.45, 0.28, 700); playTone(90, 0.4, 'sawtooth', 0.12, 45); }
function sfxCoin() { playTone(1320, 0.09, 'sine', 0.10); setTimeout(() => playTone(1760, 0.14, 'sine', 0.10), 70); }
function sfxHurt() { playTone(180, 0.22, 'sawtooth', 0.14, 90); }
function sfxHeal() { playTone(523, 0.18, 'sine', 0.10); setTimeout(() => playTone(784, 0.24, 'sine', 0.10), 110); }
function sfxWin() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.32, 'triangle', 0.13), i * 140)); }
function sfxLose() { [392, 330, 262, 196].forEach((f, i) => setTimeout(() => playTone(f, 0.36, 'triangle', 0.12), i * 170)); }
function sfxClick() { playTone(840, 0.05, 'triangle', 0.06); }
