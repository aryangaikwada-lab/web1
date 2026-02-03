// Moving NO button
function dodgeNo(btn) {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}

// Save choices
function saveChoice(type, value, redirect) {
    localStorage.setItem(type, value);

    const food = localStorage.getItem("food");
    const dessert = localStorage.getItem("dessert");
    const place = localStorage.getItem("place");

    if (food && dessert && place) {
        window.location.href = "letter.html";
    } else {
        window.location.href = redirect;
    }
}