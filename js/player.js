class Player {
    constructor(x, y) {
        this.reset(x, y);
        this.width = 20;
        this.height = 20;
        this.color = '#00f0ff'; // neon cyan
        this.speed = 300;
        this.jumpForce = -500;
        this.wallJumpForceX = 400; // Increased horizontal wall jump force
        this.wallJumpForceY = -450;
    }
    
    reset(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.canDoubleJump = true;
        this.isGrounded = false;
        this.touchingWall = 0; // -1 left, 1 right, 0 none
        this.dead = false;
        
        this.coyoteTime = 0;
        this.jumpBuffer = 0;
        this.wallJumpTimer = 0;
    }

    update(dt, input, worldGravity) {
        if (this.dead) return;

        this.coyoteTime -= dt;
        this.jumpBuffer -= dt;
        this.wallJumpTimer -= dt;

        // Gravity
        this.vy += worldGravity * dt;

        // Horizontal movement
        let moveDir = 0;
        if (input.left) moveDir = -1;
        if (input.right) moveDir = 1;

        if (this.touchingWall !== 0 && !this.isGrounded && this.vy > 0) {
            // Wall slide
            this.vy = Math.min(this.vy, 100); 
        }

        if (this.wallJumpTimer <= 0) {
            // normal horizontal control
            this.vx = moveDir * this.speed;
        }

        // Process buffered jump
        if (this.jumpBuffer > 0) {
            this.executeJump();
        }
    }

    jump() {
        this.jumpBuffer = 0.15; // 150ms jump buffer
        this.executeJump();
    }
    
    executeJump() {
        if (this.jumpBuffer <= 0) return;
        
        if (this.isGrounded || this.coyoteTime > 0) {
            this.vy = this.jumpForce;
            this.isGrounded = false;
            this.coyoteTime = 0;
            this.jumpBuffer = 0;
            AudioSys.jump();
            particles.emit(this.x + this.width/2, this.y + this.height, this.color, 10);
        } else if (this.touchingWall !== 0) {
            // Wall jump
            this.vy = this.wallJumpForceY;
            this.vx = this.touchingWall * -this.wallJumpForceX;
            this.wallJumpTimer = 0.2; // disable input for 0.2s
            this.canDoubleJump = true;
            this.jumpBuffer = 0;
            AudioSys.jump();
            particles.emit(this.x + (this.touchingWall > 0 ? this.width : 0), this.y + this.height/2, this.color, 10);
        } else if (this.canDoubleJump) {
            // Double jump
            this.vy = this.jumpForce * 0.8;
            this.canDoubleJump = false;
            this.jumpBuffer = 0;
            AudioSys.doubleJump();
            particles.emit(this.x + this.width/2, this.y + this.height, this.color, 15);
        }
    }
    
    die() {
        if(this.dead) return;
        this.dead = true;
        AudioSys.die();
        particles.emit(this.x+this.width/2, this.y+this.height/2, '#ff1744', 30, 5);
    }
}
