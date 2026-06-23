const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;

const ball = {
    x: 800,
    y: 250,
    radius: 15,
    speed: 5
};

const bat = {
    x: 120,
    y: 200,
    width: 25,
    height: 100
};

function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
}

function drawBat() {
    ctx.fillStyle = "brown";
    ctx.fillRect(bat.x, bat.y, bat.width, bat.height);
}

function update() {
    ball.x -= ball.speed;

    if (ball.x < -20) {
        ball.x = 800;
        ball.y = 100 + Math.random() * 300;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBall();
    drawBat();

    update();

    requestAnimationFrame(draw);
}

function swing() {
    if (
        ball.x < bat.x + 80 &&
        ball.x > bat.x - 20 &&
        ball.y > bat.y &&
        ball.y < bat.y + bat.height
    ) {
        score++;
        document.getElementById("score").textContent =
            "Score: " + score;

        ball.x = 800;
        ball.y = 100 + Math.random() * 300;

        ball.speed += 0.3;
    }
}

document.getElementById("swingBtn").addEventListener("click", swing);

draw();