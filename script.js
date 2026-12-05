/****************** YOUR NAME: Danylo Titov ******************/
let modelName = "XYZ";
let duration = 0;
function recalculate() {
    let costLabel = document.getElementById("calculated-cost");
    let totalCost = 0;
    if (modelName === "XYZ") {
        totalCost = duration * 100;
    } else if (modelName === "CPRG") {
        totalCost = duration * 213;
    }
    costLabel.innerHTML = totalCost.toFixed(2);
}
let modelButton = document.getElementById("model-button");
function changeModel() {
    let modelLabel = document.getElementById("model-text");
    if (modelName === "XYZ") {
        modelName = "CPRG";
        modelLabel.innerHTML = "Model CPRG";
    } else if (modelName === "CPRG") {
        modelName = "XYZ";
        modelLabel.innerHTML = "Model XYZ";
    }
    recalculate();
}
modelButton.addEventListener("click", changeModel);
let durationButton = document.getElementById("duration-button");
function changeDuration() {
    let durationLabel = document.getElementById("duration-text");
    let newDuration = prompt("Enter the number of rental days:");
    if (newDuration === null || newDuration.trim() === "") return;
    let days = Number(newDuration);
    if (!Number.isInteger(days) || days < 0) {
        alert("Please enter a valid number of days.");
        return;
    }
    duration = days;
    durationLabel.innerHTML = duration;
    recalculate();
}
durationButton.addEventListener("click", changeDuration);
