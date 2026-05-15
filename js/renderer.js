class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        // Forest Colors
        this.calmColor = '#81c784'; // Soft green
        this.chaosColor = '#ff8a65'; // Orange/autumn
        this.gravityColor = '#64b5f6'; // Magic blue
        this.dangerColor = '#e57373'; // Poison red
        this.woodColor = '#5d4037'; // Bark brown
        this.bg = '#0d1a10'; // Dark forest background
        
        this.camera = {x: 0, y: 0};
    }
    
    resize(w, h) {
        this.canvas.width = w;
        this.canvas.height = h;
    }
    
    updateCamera(player) {
        const targetX = player.x - this.canvas.width / 3;
        const targetY = player.y - this.canvas.height / 2;
        this.camera.x += (targetX - this.camera.x) * 0.1;
        this.camera.y += (targetY - this.camera.y) * 0.1;
    }
    
    clear() {
        const grad = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        grad.addColorStop(0, '#122617'); // top
        grad.addColorStop(1, '#08120a'); // bottom
        this.ctx.fillStyle = grad;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    drawGrid() {
        this.ctx.save();
        
        // Canopy layer at top
        this.ctx.fillStyle = 'rgba(27, 60, 30, 0.4)';
        this.ctx.beginPath();
        for(let x = 0; x < this.canvas.width + 300; x += 150) {
            this.ctx.arc(x - (this.camera.x * 0.1) % 150, 0, 100, 0, Math.PI);
        }
        this.ctx.fill();

        // Parallax background trees
        const offX = -(this.camera.x * 0.2);
        
        // Calculate starting x to tile cleanly
        let startX = offX % 300;
        if(startX > 0) startX -= 300;
        
        for(let x = startX - 300; x < this.canvas.width + 300; x += 300) {
            // Big tree trunk
            this.ctx.fillStyle = '#2d1b15';
            this.ctx.fillRect(x, 0, 60, this.canvas.height);
            // Tree bark details
            this.ctx.fillStyle = '#1e110d';
            this.ctx.fillRect(x + 10, 0, 5, this.canvas.height);
            this.ctx.fillRect(x + 40, 0, 8, this.canvas.height);
            
            // Leaves on this tree
            this.ctx.fillStyle = '#1e3820';
            this.ctx.beginPath();
            this.ctx.arc(x + 30, 100, 80, 0, Math.PI*2);
            this.ctx.arc(x - 20, 180, 60, 0, Math.PI*2);
            this.ctx.arc(x + 80, 250, 70, 0, Math.PI*2);
            this.ctx.fill();

            // Smaller tree behind
            this.ctx.fillStyle = '#1c1512';
            this.ctx.fillRect(x + 150, 0, 30, this.canvas.height);
        }
        
        this.ctx.restore();
    }
    
    drawPlayer(player) {
        if(player.dead) return;
        const cx = player.x - this.camera.x;
        const cy = player.y - this.camera.y;
        
        this.ctx.save();
        this.ctx.translate(cx, cy);
        
        // Monkey dimensions are based on player.width / player.height (20x20 usually)
        const w = player.width;
        const h = player.height;

        // Tail
        this.ctx.strokeStyle = '#6d4c41'; // Brown
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        // Tail swings behind
        this.ctx.moveTo(w/2, h*0.8);
        this.ctx.quadraticCurveTo(-10, h + 5, -5, h - 5);
        this.ctx.stroke();

        // Monkey Body (Brown)
        this.ctx.fillStyle = '#6d4c41'; 
        this.ctx.fillRect(0, 0, w, h);
        
        // Face (Light Beige)
        this.ctx.fillStyle = '#d7ccc8';
        // Face area pointing right (assuming moving right normally, or just a simple face)
        this.ctx.fillRect(w*0.3, h*0.2, w*0.7, h*0.6); 
        
        // Eyes
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(w*0.6, h*0.35, 3, 3);
        this.ctx.fillRect(w*0.85, h*0.35, 3, 3);
        
        // Ears
        this.ctx.fillStyle = '#6d4c41';
        this.ctx.beginPath();
        this.ctx.arc(0, h*0.4, 4, 0, Math.PI*2);
        this.ctx.arc(w, h*0.4, 4, 0, Math.PI*2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    drawPlatform(p, state) {
        if(!p.active) return;
        const cx = p.x - this.camera.x;
        const cy = p.y - this.camera.y;
        
        this.ctx.save();
        let glow = this.calmColor;
        let fill = this.woodColor;
        
        if(state === 'CHAOS') { glow = this.chaosColor; fill = '#4e342e'; } 
        else if (state === 'GRAVITY') { glow = this.gravityColor; fill = '#3e2723'; }
        
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = glow;
        
        // Branch main body
        this.ctx.fillStyle = fill;
        this.ctx.beginPath();
        if(this.ctx.roundRect) {
            this.ctx.roundRect(cx, cy, p.w, p.h, 10);
        } else {
            this.ctx.fillRect(cx, cy, p.w, p.h); // fallback
        }
        this.ctx.fill();
        
        // Moss and leaves on top
        this.ctx.fillStyle = glow;
        this.ctx.beginPath();
        if(this.ctx.roundRect) {
            this.ctx.roundRect(cx, cy, p.w, Math.min(8, p.h), [10, 10, 0, 0]);
        } else {
            this.ctx.fillRect(cx, cy, p.w, Math.min(8, p.h)); // fallback
        }
        this.ctx.fill();

        // Vines hanging down
        this.ctx.strokeStyle = glow;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        for(let i = 20; i < p.w - 10; i += 40) {
            this.ctx.moveTo(cx + i, cy + p.h);
            this.ctx.quadraticCurveTo(cx + i - 5, cy + p.h + 10, cx + i, cy + p.h + 20 + (i%15));
        }
        this.ctx.stroke();

        this.ctx.restore();
    }
    
    drawDanger(d) {
        const cx = d.x - this.camera.x;
        const cy = d.y - this.camera.y;
        
        this.ctx.save();
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = '#69f0ae'; // Poisonous bright green
        
        if (d.type === 'spike') {
            // Thorny bushes / brambles
            this.ctx.fillStyle = '#1b5e20'; // Dark green bush
            this.ctx.beginPath();
            for(let i=0; i<d.w; i+=30) {
                this.ctx.arc(cx + i + 15, cy + d.h, 20, Math.PI, 0); // bush shapes
            }
            this.ctx.fill();
            
            // Giant Thorns
            this.ctx.fillStyle = '#b71c1c'; // Red poison thorns
            this.ctx.beginPath();
            for(let i=0; i<d.w; i+=20) {
                this.ctx.moveTo(cx + i, cy + d.h - 5);
                this.ctx.lineTo(cx + i + 10, cy - 10); // pointy thorn
                this.ctx.lineTo(cx + i + 20, cy + d.h - 5);
            }
            this.ctx.fill();

        } else if (d.type === 'saw') {
            // Carnivorous Plant
            this.ctx.translate(cx + d.w/2, cy + d.h/2);
            this.ctx.rotate(d.angle);
            
            // Plant base
            this.ctx.fillStyle = '#4caf50';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, d.w/2.5, 0, Math.PI*2);
            this.ctx.fill();
            
            // Jaws / Teeth
            this.ctx.fillStyle = '#c62828';
            for(let i=0; i<8; i++) {
                this.ctx.rotate(Math.PI/4);
                this.ctx.beginPath();
                this.ctx.moveTo(-10, -d.w/2.5);
                this.ctx.lineTo(0, -d.w/1.5);
                this.ctx.lineTo(10, -d.w/2.5);
                this.ctx.fill();
            }
            
            // Inner mouth
            this.ctx.fillStyle = '#880e4f';
            this.ctx.beginPath();
            this.ctx.arc(0, 0, d.w/4, 0, Math.PI*2);
            this.ctx.fill();
        }
        
        this.ctx.restore();
    }
    
    drawPortal(p) {
        const cx = p.x - this.camera.x;
        const cy = p.y - this.camera.y;
        
        this.ctx.save();
        this.ctx.translate(cx + p.w/2, cy + p.h/2);
        
        // Floating & rotating animation
        const time = Date.now() / 200;
        const floatY = Math.sin(time) * 5;
        this.ctx.translate(0, floatY);
        this.ctx.rotate(Math.sin(time/2) * 0.2); // subtle rotation
        
        this.ctx.shadowBlur = 15;
        this.ctx.shadowColor = '#ffee58'; 
        
        // Banana Body
        this.ctx.fillStyle = '#ffeb3b';
        this.ctx.strokeStyle = '#f57f17';
        this.ctx.lineWidth = 2;
        
        this.ctx.beginPath();
        this.ctx.moveTo(-10, -15);
        this.ctx.quadraticCurveTo(20, -10, 15, 15); // outer curve
        this.ctx.quadraticCurveTo(0, 10, -10, 5); // bottom tip
        this.ctx.quadraticCurveTo(5, -5, -10, -15); // inner curve
        this.ctx.fill();
        this.ctx.stroke();
        
        // Stem
        this.ctx.fillStyle = '#5d4037';
        this.ctx.beginPath();
        this.ctx.moveTo(-10, -15);
        this.ctx.lineTo(-13, -19);
        this.ctx.lineTo(-9, -20);
        this.ctx.lineTo(-6, -14);
        this.ctx.fill();

        this.ctx.restore();
    }
    
    drawParticles(ps) {
        this.ctx.save();
        this.ctx.translate(-this.camera.x, -this.camera.y);
        ps.draw(this.ctx);
        this.ctx.restore();
    }
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 255, 255';
    }
}
