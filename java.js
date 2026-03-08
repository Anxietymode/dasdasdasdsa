const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
const msg = document.getElementById('message');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const heartPoints = [];
const codes = ["0", "1", "love", "Mama", "{ }", "8", "March", "</>", "heart", "if()", "const"];

// Математика формы сердца
function getHeartPoint(t) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return { x: x * 15, y: -y * 15 };
}

for (let t = 0; t < Math.PI * 2; t += 0.1) {
    heartPoints.push(getHeartPoint(t));
}

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.target = heartPoints[Math.floor(Math.random() * heartPoints.length)];
        this.text = codes[Math.floor(Math.random() * codes.length)];
        this.speed = Math.random() * 0.02 + 0.01;
        this.alpha = 0;
        this.color = `hsl(${Math.random() * 30 + 330}, 100%, 70%)`;
        this.fontSize = Math.random() * 12 + 10;
    }

    draw() {
        let tx = this.target.x + canvas.width / 2;
        let ty = this.target.y + canvas.height / 2;

        this.x += (tx - this.x) * this.speed;
        this.y += (ty - this.y) * this.speed;

        if (this.alpha < 1) this.alpha += 0.01;

        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.font = `${this.fontSize}px monospace`;
        ctx.fillText(this.text, this.x, this.y);
    }
}

for (let i = 0; i < 300; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.fillStyle = 'rgba(26, 10, 26, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => p.draw());
    requestAnimationFrame(animate);
}

setTimeout(() => {
    msg.style.opacity = '1';
}, 2500);

animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});