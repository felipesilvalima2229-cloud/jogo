class WorldStateManager {
    constructor() {
        this.states = ['CALM', 'CHAOS', 'GRAVITY'];
        this.currentStateIdx = 0;
        this.timer = 0;
        this.interval = 8; // changes every 8 seconds
        this.gravity = 1000;
    }
    reset() {
        this.currentStateIdx = 0;
        this.timer = this.interval;
        this.applyState();
    }
    update(dt, platforms) {
        this.timer -= dt;
        if (this.timer <= 0) {
            this.timer = this.interval;
            this.currentStateIdx = (this.currentStateIdx + 1) % this.states.length;
            this.applyState(platforms);
        }
    }
    applyState(platforms) {
        const state = this.states[this.currentStateIdx];
        if (state === 'CALM') {
            this.gravity = 1000;
        } else if (state === 'CHAOS') {
            this.gravity = 1200;
        } else if (state === 'GRAVITY') {
            this.gravity = 500; // Low gravity
        }
        
        if (platforms) {
            for(let p of platforms) {
                p.morph(state);
            }
        }
        
        // Update UI
        const stateEl = document.getElementById('hud-state');
        if(stateEl) stateEl.innerText = state;
        AudioSys.morph();
    }
    getState() {
        return this.states[this.currentStateIdx];
    }
}
