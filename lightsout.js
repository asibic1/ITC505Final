const game = 5;
let play = [];

function init() {
    const playDiv = document.getElementById("play");
    playDiv.innerHTML = "";
    play = [];

    for (let a = 0; a < game; a++) {
        play[a] = [];
        for (let b = 0; b < game; b++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.row = a;
            cell.dataset.col = b;
            cell.addEventListener("click", () => toggle(a, b));

            playDiv.appendChild(cell);
            play[a][b] = false;
        }
    }
}

function toggle(a, b) {
    const coords = [
        [a, b],
        [a - 1, b],
        [a + 1, b],
        [a, b - 1],
        [a, b + 1]
    ];

    coords.forEach(([aa, bb]) => {
        if (aa >= 0 && aa < game && bb >= 0 && bb < game) {
            play[aa][bb] = !play[aa][bb];
        }
    });

    render();
    checkWin();
}

function render() {
    document.querySelectorAll(".cell").forEach(cell => {
        const a = parseInt(cell.dataset.row);
        const b = parseInt(cell.dataset.col);
        if (play[a][b]) cell.classList.add("on");
        else cell.classList.remove("on");
    });
}

function randomize() {
    for (let a = 0; a < game; a++) {
        for (let b = 0; b < game; b++) {
            play[a][b] = Math.random() > 0.5;
        }
    }
    render();
}

function checkWin() {
    const allOff = play.every(row => row.every(cell => !cell));
    if (allOff) {
        setTimeout(() => alert("You Win!"), 100);
    }
}

document.getElementById("playBtn").addEventListener("click", randomize);

init();
render();