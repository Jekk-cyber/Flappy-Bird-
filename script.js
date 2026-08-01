const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let birdX = 100;
let birdY = 200;
let gravity = 0.5;
let speed = 0;

let pipeX = canvas.width;
let pipeWidth = 60;
let pipeGap = 180;
let minGap = 100;
let pipeTopHeight = 200;

let score = 0;
let gameOver = false;
let pipePassed = false;
let lives = 3;
let pipeSpeed = 2;
let bombX = canvas.width + 100;
let bombY = 300;
let bombTimer = 0;
let bombActive = false;
let coinX = canvas.width + 100;
let coinY = 250;
let wind = 0;
let windTimer = 0;
let medal = "";
let fakePipeX = canvas.width + 500;
let fakePipeTop = 150;
let combo = 0;
let shield = false;
let shieldTimer = 0;
let coinMultiplier = false;
let coinMultiplierTimer = 0;
let magnet = false;
let magnetTimer = 0;

function game() {
    // Tambahkan gravitasi
    speed += gravity;
    windTimer++;

if (score >= 15) {
    if (windTimer >= 180) {
        wind = (Math.random() - 0.5) * 1.2;
        windTimer = 0;
    }

    birdX += wind;
}

    birdY += speed;
    if (birdX < 20) birdX = 20;
if (birdX > canvas.width - 20) birdX = canvas.width - 20;

    // Bersihkan layar
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Gambar langit
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gambar burung
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(birdX, birdY, 20, 0, Math.PI * 2);
    ctx.fill();
    
    // Gambar koin
ctx.fillStyle = "gold";
ctx.beginPath();
ctx.arc(coinX, coinY, 10, 0, Math.PI * 2);
ctx.fill();
    
    // Gerakkan pipa
pipeX -= pipeSpeed;
coinX -= 2;

// Gambar pipa atas
ctx.fillStyle = "green";
ctx.fillRect(pipeX, 0, pipeWidth, pipeTopHeight);

// Gambar pipa bawah
ctx.fillRect(
    pipeX,
    pipeTopHeight + pipeGap,
    pipeWidth,
    canvas.height - (pipeTopHeight + pipeGap)
);

// Pipa palsu
if (score >= 30) {
    fakePipeX -= pipeSpeed;

    ctx.globalAlpha = 0.4;

    ctx.fillStyle = "green";
    ctx.fillRect(fakePipeX, 0, pipeWidth, fakePipeTop);

    ctx.fillRect(
        fakePipeX,
        fakePipeTop + pipeGap,
        pipeWidth,
        canvas.height - (fakePipeTop + pipeGap)
    );

    ctx.globalAlpha = 1;

    if (fakePipeX + pipeWidth < 0) {
        fakePipeX = canvas.width + 300;
        fakePipeTop = Math.random() * 250 + 50;
    }
}

// Gambar bom, cek tabrakan bom, reset bom
if (score >= 20) {
    bombTimer++;

    if (!bombActive && bombTimer > 150) {
        bombX = canvas.width + 50;
        bombY = Math.random() * 500 + 50;
        bombActive = true;
        bombTimer = 0;
    }

    if (bombActive) {
        bombX -= pipeSpeed + 1;

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(bombX, bombY, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "orange";
        ctx.beginPath();
        ctx.moveTo(bombX, bombY - 12);
        ctx.lineTo(bombX + 6, bombY - 20);
        ctx.stroke();

        if (
            Math.abs(birdX - bombX) < 30 &&
            Math.abs(birdY - bombY) < 30
        ) {
            lives--;
            birdX = 100;
            birdY = 200;
            speed = 0;
            bombActive = false;

            if (lives <= 0) {
                gameOver = true;
            }
        }

        if (bombX < -20) {
            bombActive = false;
        }
    }
}

// Tambah skor
if (pipeX + pipeWidth < birdX && !pipePassed) {
    score++;
    pipePassed = true;
}

// Tingkat kesulitan
if (score >= 10) {
    pipeSpeed = 2.5;
}

if (score >= 20) {
    pipeSpeed = 3;
}

if (score >= 30) {
    pipeSpeed = 3.5;
}

if (score >= 50) {
    pipeSpeed = 4;
}

// Medali
if (score >= 100) {
    medal = "💎 Diamond";
} else if (score >= 50) {
    medal = "🥇 Emas";
} else if (score >= 25) {
    medal = "🥈 Perak";
} else if (score >= 10) {
    medal = "🥉 Perunggu";
} else {
    medal = "";
}

// Reset pipa
if (pipeX + pipeWidth < 0) {
    pipeX = canvas.width;

    pipeGap = Math.max(180 - score * 2, minGap);

    pipeTopHeight = Math.random() * (canvas.height - pipeGap - 100) + 50;

    pipePassed = false;
}

// Ambil koin
if (
    Math.abs(birdX - coinX) < 25 &&
    Math.abs(birdY - coinY) < 25
) {
    combo++;

if (coinMultiplier) {
    score += 10;
} else {
    score += 5;
}

// Hadiah combo
if (combo == 3) {
    score += 2;
    alert("🔥 Combo 3! Bonus +2 Skor");
}

if (combo == 5) {
    score += 10;
    alert("🪙 Combo 5! Bonus +10 Skor");
}

if (combo == 8) {
    lives++;
    alert("❤️ Combo 8! Nyawa +1");
}

if (combo == 12) {
    shield = true;
    shieldTimer = 300;
    alert("🛡️ Combo 12! Perisai Aktif");
}

if (combo == 20) {
    magnet = true;
    magnetTimer = 600;
    alert("🧲 Combo 20! Magnet Koin Aktif");
}

    coinX = canvas.width + 200;
    coinY = Math.random() * 500 + 50;
}

// Reset koin
if (coinX < -20) {
    coinX = canvas.width + 200;
    coinY = Math.random() * 500 + 50;
}

// Tampilkan skor
ctx.fillStyle = "black";
ctx.font = "30px Arial";
ctx.fillText("Skor: " + score, 10, 40);

ctx.fillStyle = "red";
ctx.font = "25px Arial";
ctx.fillText("❤️ " + lives, 280, 40);
ctx.fillStyle = "blue";
ctx.font = "18px Arial";

if (score >= 15) {
    if (wind > 0) {
        ctx.fillText("🌬️ →", 10, 70);
    } else if (wind < 0) {
        ctx.fillText("🌬️ ←", 10, 70);
    } else {
        ctx.fillText("🌬️ Tenang", 10, 70);
    }
}
ctx.fillStyle = "purple";
ctx.font = "20px Arial";
ctx.fillText(medal, 10, 100);
ctx.fillStyle = "orange";
ctx.font = "20px Arial";
ctx.fillStyle = "orange";
ctx.font = "20px Arial";
ctx.fillText("🔥 Combo: " + combo, 10, 130);

// shield
if (shield) {
    shieldTimer--;

    ctx.fillStyle = "cyan";
    ctx.beginPath();
    ctx.arc(birdX, birdY, 28, 0, Math.PI * 2);
    ctx.stroke();

    if (shieldTimer <= 0) {
        shield = false;
    }
}

// Cek tabrakan
if (
    birdX + 20 > pipeX &&
    birdX - 20 < pipeX + pipeWidth &&
    (birdY - 20 < pipeTopHeight ||
     birdY + 20 > pipeTopHeight + pipeGap)
) {
    lives--;
    combo = 0;

    birdX = 100;
    birdY = 200;
    speed = 0;
    pipeX = canvas.width;
    pipeTopHeight = Math.random() * 250 + 50;
    pipePassed = false;

    if (lives <= 0) {
        gameOver = true;
    }
}

if (birdY > canvas.height || birdY < 0) {
    lives--;

    birdX = 100;
    birdY = 200;
    speed = 0;

    if (lives <= 0) {
        gameOver = true;
    }
}

if (gameOver) {
    alert("Game Over!\nSkor: " + score);
    location.reload();
    return;
}

 requestAnimationFrame(game);
}

game();

canvas.addEventListener("touchstart", function () {
    speed = -6;
});

canvas.addEventListener("click", function () {
    speed = -6;
});