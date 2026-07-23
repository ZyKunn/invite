/**
 * 粒子背景 Canvas 动画
 *
 * @author   ZyKun
 * @created  2026-07-15 11:12:41
 */

let renderTime = 0;
let world = {

    x: 0,

    y: 0,

    time: 0

};

const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

const particles = [];

const COUNT = 220;

const mouse = {

    x: window.innerWidth / 2,
    y: window.innerHeight / 2,

    tx: window.innerWidth / 2,
    ty: window.innerHeight / 2

};

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", () => {

    resize();
    init();

});

window.addEventListener("mousemove", e => {

    mouse.tx = e.clientX;
    mouse.ty = e.clientY;

});

function init() {

    particles.length = 0;

    for (let i = 0; i < COUNT; i++) {

        const layer = Math.random();

        let radius;
        let alpha;
        let speed;
        let depth;
        let color;

        // ---------- Far ----------
        if (layer < 0.6) {

            radius = Math.random() * 0.5 + 0.5;

            alpha = Math.random() * 0.03 + 0.02;

            speed = Math.random() * 0.01 + 0.005;

            depth = 0.5;

            color = "180,210,255";

        }

        // ---------- Middle ----------
        else if (layer < 0.9) {

            radius = Math.random() * 0.8 + 0.8;

            alpha = Math.random() * 0.05 + 0.06;

            speed = Math.random() * 0.015 + 0.012;

            depth = 1;

            color = "235,240,255";

        }

        // ---------- Near ----------
        else {

            radius = Math.random() * 0.8 + 1.6;

            alpha = Math.random() * 0.06 + 0.12;

            speed = Math.random() * 0.02 + 0.025;

            depth = 2;

            color = "255,255,255";

        }

        particles.push({

            baseX: Math.random() * canvas.width,
            baseY: Math.random() * canvas.height,

            x: 0,
            y: 0,

            radius,
            speed,
            depth,
            color,

            // 固定透明度
            baseAlpha: alpha,

            // 每个粒子的呼吸相位
            phase: Math.random() * Math.PI * 2

        });

    }

}

function randomColor() {

    const colors = [

        "255,255,255",

        "245,248,255",

        "220,232,255",

        "205,225,255"

    ];

    return colors[Math.floor(Math.random() * colors.length)];

}

function updateMouse() {

    mouse.x += (mouse.tx - mouse.x) * .035;
    mouse.y += (mouse.ty - mouse.y) * .035;

}

// function drawCursorLight() {

//     // 外层柔光
//     let outer = ctx.createRadialGradient(
//         mouse.x,
//         mouse.y,
//         0,
//         mouse.x,
//         mouse.y,
//         420
//     );

//     outer.addColorStop(0, "rgba(120,170,255,.025)");
//     outer.addColorStop(0.35, "rgba(100,140,255,.015)");
//     outer.addColorStop(1, "rgba(0,0,0,0)");

//     ctx.fillStyle = outer;
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

//     // 内层柔光
//     let inner = ctx.createRadialGradient(
//         mouse.x,
//         mouse.y,
//         0,
//         mouse.x,
//         mouse.y,
//         160
//     );

//     inner.addColorStop(0, "rgba(210,225,255,.05)");
//     inner.addColorStop(0.6, "rgba(150,180,255,.02)");
//     inner.addColorStop(1, "rgba(0,0,0,0)");

//     ctx.fillStyle = inner;
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

// }

function drawParticles() {

    particles.forEach(p => {

        p.x = p.baseX + world.x * p.depth;
        p.y = p.baseY + world.y * p.depth;

        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;

        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;

        ctx.beginPath();

        const alpha =
            p.baseAlpha +
            Math.sin(renderTime + p.phase) * 0.01;

        ctx.globalAlpha = alpha;
        ctx.arc(

            p.x,

            p.y,

            p.radius,

            0,

            Math.PI * 2

        );

        ctx.fillStyle = `rgb(${p.color})`;
        ctx.shadowBlur = 0;
        ctx.shadowColor = "transparent";

        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.alpha > .16) {

            ctx.beginPath();

            ctx.arc(

                p.x,

                p.y,

                p.radius * 3,

                0,

                Math.PI * 2

            );

            ctx.fillStyle = `rgba(${p.color},0.018)`;

            ctx.fill();

        }

    });

}

function animate() {

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    updateMouse();

    updateWorld();

    drawParticles();

    requestAnimationFrame(animate);

}

function updateWorld() {

    world.time += 0.0015;

    world.x = Math.sin(world.time) * 12;

    world.y = Math.cos(world.time * 0.7) * 8;

}

resize();

init();

renderTime += 0.01;
animate();