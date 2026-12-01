function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function fondoColorRandom() {
    document.body.style.backgroundColor = randomColor();
}

function fondoReset() {
    document.body.style.backgroundColor = "white";
}

document.addEventListener("click", fondoColorRandom);
document.addEventListener("dblclick", fondoReset);
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        fondoColorRandom();
    }
});
document.addEventListener("keydown", function (event) {
    console.log(event);
    if (event.code === "Escape") {
        fondoReset();
    }
});