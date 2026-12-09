(function () {
    const SCALE = window.innerWidth < 768 ? 3 : 4; // размер пикселя
    const SPEED = 90; // скорость, пикселей в секунду

    const PALETTE = {
        b: '#c05c63', B: '#9c3f46',   // берет
        h: '#5a3a2e',                 // волосы
        s: '#f3c9b0',                 // кожа
        g: '#2b1e1f',                 // очки
        j: '#e0a64a',                 // горчичный жакет
        w: '#fff8f6',                 // белый топ
        p: '#d17a80',                 // сумочка
        d: '#6f8fc9', D: '#4f6ea8',   // джинсы клёш
        o: '#3d2c2e'                  // ботинки
    };

    const HEAD = [
        ".....bbbbb......",
        "....bbbbbbbB....",
        "....hhhhhhhh....",
        "...hhhssssss....",
        "...hhsggsggs....",
        "...hhssssss.....",
        "...hhhssss......",
        "...hhh.ss.......",
        "....jjwwwjj.....",
        "...jjjwwwjjj....",
        "..jjjjwwwjjjj..."
    ];

    const RUN = HEAD.concat([
        ".sj.jjwwwjj.js..",
        "....jjjjjjjp....",
        ".....dddddd.....",
        ".....dddddd.....",
        "....ddd..ddd....",
        "...ddd....ddd...",
        "..ddd......ddd..",
        ".dddD......dddD.",
        ".ddDD.......dddD",
        "oooo........oooo"
    ]);

    const STEP = HEAD.concat([
        "...sjjwwwjjs....",
        "....jjjjjjjp....",
        ".....dddddd.....",
        ".....dddddd.....",
        ".....ddd.dd.....",
        ".....ddd.dd.....",
        "....dddD.ddd....",
        "....dddD.dddD...",
        "...ddddD..dddD..",
        "...oooo...oooo.."
    ]);

    const FRAMES = [RUN, STEP];
    const W = 16, H = RUN.length;

    const canvas = document.createElement('canvas');
    canvas.className = 'pixel-girl';
    canvas.width = W;
    canvas.height = H;
    canvas.style.width = W * SCALE + 'px';
    canvas.style.height = H * SCALE + 'px';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    function draw(frame) {
        ctx.clearRect(0, 0, W, H);
        frame.forEach((row, y) => {
            [...row].forEach((ch, x) => {
                if (PALETTE[ch]) {
                    ctx.fillStyle = PALETTE[ch];
                    ctx.fillRect(x, y, 1, 1);
                }
            });
        });
    }

    // если в телефоне включено «уменьшить движение» — просто стоит
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        draw(STEP);
        canvas.style.transform = 'translateX(40px)';
        return;
    }

    let x = 0, dir = 1, frame = 0, lastStep = 0, lastTime = null;

    function loop(t) {
        if (lastTime === null) lastTime = t;
        const dt = Math.min((t - lastTime) / 1000, 0.05);
        lastTime = t;

        const maxX = window.innerWidth - W * SCALE;
        x += SPEED * dir * dt;
        if (x >= maxX) { x = maxX; dir = -1; }
        if (x <= 0)    { x = 0;    dir = 1;  }

        if (t - lastStep > 130) {
            frame = (frame + 1) % FRAMES.length;
            draw(FRAMES[frame]);
            lastStep = t;
        }

        const bob = frame === 1 ? -SCALE : 0;
        canvas.style.transform = `translate(${x}px, ${bob}px) scaleX(${dir})`;
        requestAnimationFrame(loop);
    }

    draw(FRAMES[0]);
    requestAnimationFrame(loop);
})();