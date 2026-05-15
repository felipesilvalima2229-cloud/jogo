class Platform {
    constructor(x, y, w, h, breakable=false) {
        this.baseX = x; this.baseY = y;
        this.baseW = w; this.baseH = h;
        this.x = x; this.y = y;
        this.w = w; this.h = h;
        this.targetW = w;
        this.breakable = breakable;
        this.broken = false;
        this.active = true;
    }
    morph(state) {
        if (state === 'CHAOS') {
            this.targetW = this.baseW * 0.5; // shrink
        } else {
            this.targetW = this.baseW;
        }
    }
    update(dt) {
        if (!this.active) return;
        // Smooth morphing
        this.w += (this.targetW - this.w) * 5 * dt;
        this.x = this.baseX + (this.baseW - this.w) / 2; // Keep centered
    }
}

class Danger {
    constructor(x, y, w, h, type='spike') {
        this.x = x; this.y = y; this.w = w; this.h = h;
        this.type = type; // 'spike', 'saw'
        this.active = true;
        this.angle = 0;
    }
    update(dt) {
        if(this.type === 'saw') {
            this.angle += dt * 5;
        }
    }
}

class Portal {
    constructor(x, y, w, h) {
        this.x = x; this.y = y; this.w = w; this.h = h;
    }
}
