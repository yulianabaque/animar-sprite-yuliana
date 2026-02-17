const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const sprite = new Image();
sprite.src = "sprite.png";

const frameWidth = 64;
const frameHeight = 64;

const columns = 6; // 384 / 64
let frameX = 0;
let frameY = 0;
let gameFrame = 0;

let direction = 0; // 0=down,1=left,2=right,3=up

const keys = {
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false
};

document.addEventListener("keydown", (e) => {
    if (keys.hasOwnProperty(e.key)) {
        keys[e.key] = true;
    }
});

document.addEventListener("keyup", (e) => {
    if (keys.hasOwnProperty(e.key)) {
        keys[e.key] = false;
    }
});

function updateDirection() {

    if (keys.ArrowDown) direction = 0;      // Down
    else if (keys.ArrowUp) direction = 1;   // Up
    else if (keys.ArrowLeft) direction = 2; // Left
    else if (keys.ArrowRight) direction = 3;// Right
}

function drawSprite() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    frameY = direction;

   if (
    keys.ArrowDown ||
    keys.ArrowLeft ||
    keys.ArrowRight ||
    keys.ArrowUp
) {
    frameX = Math.floor(gameFrame / 8) % columns;
    gameFrame++;
} else {
    frameX = 0;
}

    ctx.drawImage(
        sprite,
        frameX * frameWidth,
        frameY * frameHeight,
        frameWidth,
        frameHeight,
        150,
        150,
        128,
        128
    );
}

function animate() {
    updateDirection();
    drawSprite();
    requestAnimationFrame(animate);
}

sprite.onload = function() {
    animate();
};
