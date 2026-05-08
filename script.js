const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const points = [];
const name = "حياة";
const count = 1500; // عدد النقاط (البكسلات)

// معادلة رسم القلب
function getHeartPoint(t) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x: x * 15, y: y * 15 };
}

// تهيئة النقاط
for (let i = 0; i < count; i++) {
    points.push({
        t: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.02,
        size: Math.random() * 2 + 1
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let time = Date.now() * 0.002;
    let pulse = Math.sin(time * 2) * 0.1 + 0.9; // تأثير النبض

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    
    // رسم النقاط (البكسلات)
    points.forEach(p => {
        let pos = getHeartPoint(p.t);
        ctx.fillStyle = "#ff2d55";
        ctx.beginPath();
        ctx.arc(pos.x * pulse, pos.y * pulse, p.size, 0, Math.PI * 2);
        ctx.fill();
        p.t += p.speed;
    });

    // إضافة الاسم في المنتصف
    ctx.fillStyle = "white";
    ctx.font = "bold 50px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "white";
    ctx.fillText(name, 0, 0);
    
    ctx.restore();
    requestAnimationFrame(draw);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

draw();