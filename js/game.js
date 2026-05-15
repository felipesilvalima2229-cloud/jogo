class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.renderer = new Renderer(this.canvas);
        this.player = new Player(0, 0);
        this.worldState = new WorldStateManager();
        
        this.platforms = [];
        this.dangers = [];
        this.portal = null;
        
        this.currentLevel = 0;
        this.deaths = 0;
        this.state = 'MENU'; // MENU, PLAY, DEAD, WIN
        
        this.input = { left: false, right: false, jump: false };
        this.lastTime = 0;
        
        this.setupBindings();
        this.setupEvents();
        
        window.addEventListener('resize', () => this.resize());
        this.resize();
        
        requestAnimationFrame((t) => this.loop(t));
    }
    
    resize() {
        this.renderer.resize(window.innerWidth, window.innerHeight);
    }
    
    setupBindings() {
        const s = (id) => document.getElementById(id);
        s('btn-play').addEventListener('click', () => { AudioSys.init(); this.transitionToLevel(0); });
        s('btn-how').addEventListener('click', () => {
            s('title-screen').classList.remove('active');
            s('how-screen').classList.add('active');
            this.populateHowToPlay();
        });
        s('btn-back-how').addEventListener('click', () => {
            s('how-screen').classList.remove('active');
            s('title-screen').classList.add('active');
        });
        s('btn-restart').addEventListener('click', () => { this.deaths = 0; this.startLevel(0); });
        
        const bindTouch = (id, key) => {
            const el = s(id);
            if(!el) return;
            el.addEventListener('touchstart', (e) => { e.preventDefault(); this.input[key] = true; el.classList.add('pressed'); if(key==='jump') this.player.jump(); });
            el.addEventListener('touchend', (e) => { e.preventDefault(); this.input[key] = false; el.classList.remove('pressed'); });
        };
        bindTouch('touch-left', 'left');
        bindTouch('touch-right', 'right');
        bindTouch('touch-jump', 'jump');
    }

    populateHowToPlay() {
        const grid = document.getElementById('controls-grid');
        grid.innerHTML = `
            <div class="control-item"><div class="control-key">← / →</div><div class="control-desc">Mover</div></div>
            <div class="control-item"><div class="control-key">Espaço</div><div class="control-desc">Pular / Duplo / Parede</div></div>
        `;
    }
    
    setupEvents() {
        window.addEventListener('keydown', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.input.left = true;
            if (e.code === 'ArrowRight' || e.code === 'KeyD') this.input.right = true;
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
                if(!this.input.jump) {
                    this.input.jump = true;
                    if(this.state === 'PLAY') this.player.jump();
                }
            }
        });
        window.addEventListener('keyup', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.input.left = false;
            if (e.code === 'ArrowRight' || e.code === 'KeyD') this.input.right = false;
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') this.input.jump = false;
        });
    }
    
    startLevel(levelIdx) {
        if(levelIdx >= Levels.length) {
            this.showWin();
            return;
        }
        this.currentLevel = levelIdx;
        const lvl = Levels[levelIdx];
        
        this.player.reset(lvl.start.x, lvl.start.y);
        this.worldState.reset();
        
        this.platforms = lvl.platforms.map(p => new Platform(p.x, p.y, p.w, p.h));
        this.dangers = lvl.dangers.map(d => new Danger(d.x, d.y, d.w, d.h, d.type));
        this.portal = new Portal(lvl.portal.x, lvl.portal.y, lvl.portal.w, lvl.portal.h);
        
        this.changeState('PLAY');
        document.getElementById('hud-level').innerText = lvl.name;
        document.getElementById('hud-deaths').innerText = `💀 ${this.deaths}`;
    }
    
    transitionToLevel(levelIdx) {
        if(levelIdx >= Levels.length) {
            this.showWin();
            return;
        }
        
        this.changeState('TRANSITION');
        
        const lvl = Levels[levelIdx];
        document.getElementById('transition-title').innerText = lvl.name;
        // Check if there is a hint, otherwise use default text
        document.getElementById('transition-sub').innerText = lvl.hint || "A floresta se transforma...";
        
        setTimeout(() => {
            this.startLevel(levelIdx);
        }, 3000); // 3 seconds cutscene
    }

    changeState(newState) {
        this.state = newState;
        document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
        
        if (newState === 'MENU') document.getElementById('title-screen').classList.add('active');
        if (newState === 'PLAY') {
            document.getElementById('hud').classList.add('active');
            if('ontouchstart' in window) document.getElementById('mobile-controls').classList.add('active');
        }
        if (newState === 'DEAD') {
            document.getElementById('death-screen').classList.add('active');
            setTimeout(() => this.startLevel(this.currentLevel), 1500);
        }
        if (newState === 'WIN') {
            document.getElementById('victory-screen').classList.add('active');
            document.getElementById('victory-stats').innerHTML = `
                <div class="stat-box"><div class="stat-value">${this.deaths}</div><div class="stat-label">MORTES</div></div>
            `;
        }
        if (newState === 'TRANSITION') {
            document.getElementById('transition-screen').classList.add('active');
        }
    }
    
    showWin() {
        AudioSys.win();
        this.changeState('WIN');
    }
    
    AABB(a, b) {
        return a.x < b.x + (b.w || b.width) && a.x + (a.width||a.w) > b.x &&
               a.y < b.y + (b.h || b.height) && a.y + (a.height||a.h) > b.y;
    }
    
    handleCollisions(dt) {
        const p = this.player;
        p.isGrounded = false;
        p.touchingWall = 0;
        
        // X axis
        p.x += p.vx * dt;
        for(let plat of this.platforms) {
            if(this.AABB(p, plat)) {
                if(p.vx > 0) { p.x = plat.x - p.width; p.touchingWall = 1; }
                else if(p.vx < 0) { p.x = plat.x + plat.w; p.touchingWall = -1; }
                p.vx = 0;
            }
        }
        
        // Y axis
        p.y += p.vy * dt;
        for(let plat of this.platforms) {
            if(this.AABB(p, plat)) {
                if(p.vy > 0) { 
                    p.y = plat.y - p.height; 
                    p.vy = 0; 
                    p.isGrounded = true; 
                    p.coyoteTime = 0.1; // 100ms grace period after falling off
                    p.canDoubleJump = true;
                }
                else if(p.vy < 0) { p.y = plat.y + plat.h; p.vy = 0; }
            }
        }
        
        // Dangers
        for(let d of this.dangers) {
            if(this.AABB(p, d)) {
                p.die();
                this.deaths++;
                this.changeState('DEAD');
            }
        }
        
        // Portal
        if(this.AABB(p, this.portal)) {
            // move player so it doesn't trigger again
            p.x = -9999;
            this.transitionToLevel(this.currentLevel + 1);
        }
        
        // Fall off map
        if(p.y > 2000) {
            p.die();
            this.deaths++;
            this.changeState('DEAD');
        }
    }

    loop(timestamp) {
        const dt = Math.min((timestamp - this.lastTime) / 1000, 0.05); // cap dt
        this.lastTime = timestamp;
        
        if (this.state === 'PLAY') {
            this.worldState.update(dt, this.platforms);
            document.getElementById('state-timer-fill').style.width = `${(this.worldState.timer / this.worldState.interval) * 100}%`;
            
            for(let p of this.platforms) p.update(dt);
            for(let d of this.dangers) d.update(dt);
            particles.update(dt);
            
            this.player.update(dt, this.input, this.worldState.gravity);
            this.handleCollisions(dt);
            
            this.renderer.updateCamera(this.player);
        }
        
        this.renderer.clear();
        
        if (this.state === 'PLAY' || this.state === 'DEAD') {
            this.renderer.drawGrid();
            for(let p of this.platforms) this.renderer.drawPlatform(p, this.worldState.getState());
            for(let d of this.dangers) this.renderer.drawDanger(d);
            this.renderer.drawPortal(this.portal);
            this.renderer.drawPlayer(this.player);
            this.renderer.drawParticles(particles);
        }
        
        requestAnimationFrame((t) => this.loop(t));
    }
}

// Start
window.onload = () => {
    new Game();
};
