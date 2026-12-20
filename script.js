function toggleFeature(name) {
    let box = document.getElementById(name);
    let status = document.getElementById(name + "-status");
    let card = document.getElementById(name + "-card");

    if (box.checked) {
        status.textContent = "On";
        card.style.borderColor = "#c9a2ff";
    } else {
        status.textContent = "Off";
        card.style.borderColor = "#3a2d52";
    }
}