function changeBackgroundColor() {
    document.body.style.backgroundColor = "lightblue";
}

function resetBackgroundColor() {
    document.body.style.backgroundColor = "white";
}

function displayKeyPress(event) {
    document.getElementById("keyDisplay").textContent = event.key;
}

function displayUserInput() {
    document.getElementById("textOutput").textContent =
        document.getElementById("textInput").value;
}

function combinedInteraction(event) {
    if (event.type === "click") {
        document.getElementById("combinedOutput").textContent = "click";
    }

    if (event.type === "keydown") {
        document.getElementById("combinedOutput").textContent = event.key;
    }

    if (event.type === "input") {
        document.getElementById("combinedOutput").textContent = event.target.value;
    }
}

document.getElementById("changeColorBtn").addEventListener("click", changeBackgroundColor);

document.body.addEventListener("dblclick", resetBackgroundColor);

document.addEventListener("keydown", displayKeyPress);

document.getElementById("textInput").addEventListener("input", displayUserInput);

document.getElementById("changeColorBtn").addEventListener("click", combinedInteraction);

document.addEventListener("keydown", combinedInteraction);

document.getElementById("textInput").addEventListener("input", combinedInteraction);

module.exports = {
    changeBackgroundColor,
    resetBackgroundColor,
    displayKeyPress,
    displayUserInput,
    combinedInteraction
};