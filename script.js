const words = [
    "Service",
    "Technologies",
    "Solutions",
    "Systems"
];

let index = 0;

const changingText = document.getElementById("changing-text");

setInterval(() => {
    index = (index + 1) % words.length;
    changingText.textContent = words[index];
}, 2000);