const Levels = [
    {
        name: "NÍVEL 1",
        start: {x: 50, y: 500},
        platforms: [
            {x: 0, y: 550, w: 300, h: 50},
            {x: 400, y: 450, w: 100, h: 20},
            {x: 600, y: 350, w: 100, h: 20},
            {x: 800, y: 250, w: 100, h: 20},
            {x: 1000, y: 150, w: 200, h: 50}
        ],
        dangers: [
            {x: 300, y: 580, w: 900, h: 20, type: 'spike'} // pit
        ],
        portal: {x: 1100, y: 100, w: 40, h: 50}
    },
    {
        name: "NÍVEL 2",
        start: {x: 50, y: 500},
        platforms: [
            {x: 0, y: 550, w: 150, h: 20},
            {x: 250, y: 500, w: 50, h: 20},
            {x: 400, y: 400, w: 50, h: 20},
            {x: 600, y: 400, w: 50, h: 200}, // wall
            {x: 750, y: 250, w: 100, h: 20},
            {x: 1000, y: 300, w: 100, h: 20}
        ],
        dangers: [
            {x: 0, y: 580, w: 1200, h: 20, type: 'spike'},
            {x: 600, y: 200, w: 50, h: 50, type: 'saw'}
        ],
        portal: {x: 1050, y: 250, w: 40, h: 50}
    },
    {
        name: "NÍVEL 3",
        start: {x: 50, y: 500},
        platforms: [
            {x: 0, y: 550, w: 200, h: 20},
            {x: 300, y: 450, w: 80, h: 20},
            {x: 300, y: 250, w: 80, h: 20},
            {x: 550, y: 350, w: 50, h: 300}, // tall wall
            {x: 750, y: 150, w: 50, h: 20},
            {x: 950, y: 300, w: 50, h: 20},
            {x: 1150, y: 450, w: 150, h: 20}
        ],
        dangers: [
            {x: 0, y: 600, w: 1500, h: 20, type: 'spike'}, // pit
            {x: 200, y: 500, w: 40, h: 40, type: 'saw'},
            {x: 450, y: 300, w: 40, h: 40, type: 'saw'},
            {x: 650, y: 200, w: 40, h: 40, type: 'saw'},
            {x: 850, y: 400, w: 40, h: 40, type: 'saw'}
        ],
        portal: {x: 1200, y: 400, w: 40, h: 50}
    },
    {
        name: "NÍVEL 4",
        hint: "Pule de galho em galho na parede...",
        start: {x: 50, y: 500},
        platforms: [
            {x: 0, y: 550, w: 150, h: 20},
            {x: 300, y: 250, w: 50, h: 400}, // tall wall 1
            {x: 550, y: 150, w: 50, h: 400}, // tall wall 2
            {x: 800, y: 300, w: 50, h: 400}, // tall wall 3
            {x: 1050, y: 150, w: 200, h: 20} // finish floor
        ],
        dangers: [
            {x: 0, y: 650, w: 1500, h: 20, type: 'spike'}, // bottom pit
            {x: 425, y: 350, w: 40, h: 40, type: 'saw'}, // saw between wall 1 & 2
            {x: 675, y: 450, w: 40, h: 40, type: 'saw'}, // saw between wall 2 & 3
            {x: 925, y: 200, w: 40, h: 40, type: 'saw'}  // saw between wall 3 & finish
        ],
        portal: {x: 1100, y: 100, w: 40, h: 50}
    },
    {
        name: "NÍVEL 5",
        hint: "O Caos vai encolher tudo. Seja rápido!",
        start: {x: 50, y: 500},
        platforms: [
            {x: 0, y: 550, w: 100, h: 20},
            {x: 200, y: 450, w: 80, h: 20},
            {x: 400, y: 350, w: 80, h: 20},
            {x: 600, y: 250, w: 80, h: 20},
            {x: 800, y: 350, w: 80, h: 20},
            {x: 1000, y: 450, w: 80, h: 20},
            {x: 1200, y: 550, w: 200, h: 20}
        ],
        dangers: [
            {x: 0, y: 650, w: 1500, h: 20, type: 'spike'},
            {x: 300, y: 400, w: 40, h: 40, type: 'saw'},
            {x: 500, y: 300, w: 40, h: 40, type: 'saw'},
            {x: 700, y: 300, w: 40, h: 40, type: 'saw'},
            {x: 900, y: 400, w: 40, h: 40, type: 'saw'},
            {x: 1100, y: 500, w: 40, h: 40, type: 'saw'}
        ],
        portal: {x: 1250, y: 500, w: 40, h: 50}
    }
];
