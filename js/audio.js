// Simple Web Audio API sound generator
const AudioSys = {
    ctx: null,
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },
    playTone(freq, type, duration, vol=0.1) {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    },
    jump() { this.playTone(400, 'square', 0.1, 0.05); },
    doubleJump() { this.playTone(600, 'square', 0.1, 0.05); },
    die() { this.playTone(100, 'sawtooth', 0.5, 0.2); },
    morph() { this.playTone(200, 'sine', 0.3, 0.1); },
    win() { this.playTone(800, 'sine', 1, 0.1); }
};
