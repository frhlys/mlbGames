const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const swingBtn = document.getElementById("swingBtn");

let score = 0;
let pitchSpeed = 6;
let swinging = false;
let batAngle = 0;

const batter = {
    x: 650,
    y: 300
};

let ball = {};

function newPitch() {
    ball = {
        x: 80,
        y: 250 + Math.random() * 100 - 50,
        radius: 10,
        speed: pitchSpeed,
        hit: false,
        vx: 0,
        vy: 0
    };
}

newPitch();

function swing() {
    swinging = true;
    batAngle = -60;

    setTimeout(() => {
        swinging = false;
        batAngle = 0;
    }, 200);

    checkHit();
}

swingBtn.addEventListener("click", swing);

document.addEventListener("keydown", e => {
    if (e.code === "Space") swing();
});

function checkHit() {

    const dx = ball.x - batter.x;
    const dy = ball.y - batter.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 70 && !ball.hit) {

        ball.hit = true;

        const timing = Math.abs(ball.x - batter.x);

        let power = 0;

        if (timing < 10) {
            power = 18; // perfect
            score += 100;
        }
        else if (timing < 25) {
            power = 14; // good
            score += 50;
        }
        else {
            power = 10; // weak hit
            score += 20;
        }

        ball.vx = -power;
        ball.vy = -power * 0.6;

        scoreEl.textContent = `Score: ${score}`;
    }
}

function update() {

    if (!ball.hit) {
        ball.x += ball.speed;

        if (ball.x > canvas.width) {
            newPitch();
        }
    }
    else {

        ball.x += ball.vx;
        ball.y += ball.vy;

        ball.vy += 0.3; // gravity

        if (ball.y > canvas.height) {
            pitchSpeed += 0.2;
            newPitch();
        }
    }
}

function drawField() {

    // grass
    ctx.fillStyle = "#2e8b57";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // dirt
    ctx.fillStyle = "#c68642";
    ctx.beginPath();
    ctx.arc(650, 300, 90, 0, Math.PI * 2);
    ctx.fill();

    // strike zone
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;
    ctx.strokeRect(600, 220, 50, 100);
}

function drawPitcher() {

    ctx.fillStyle = "navy";
    ctx.fillRect(70, 220, 40, 80);
}

function drawBatter() {

    ctx.fillStyle = "black";
    ctx.fillRect(batter.x - 15, batter.y - 50, 30, 70);

    // bat
    ctx.save();
    ctx.translate(batter.x, batter.y - 20);
    ctx.rotate((batAngle * Math.PI) / 180);

    ctx.fillStyle = "#deb887";
    ctx.fillRect(0, -4, 80, 8);

    ctx.restore();
}

function drawBall() {

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();

    // seams
    ctx.strokeStyle = "red";
    ctx.stroke();
}

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawField();
    drawPitcher();
    drawBatter();
    drawBall();
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
