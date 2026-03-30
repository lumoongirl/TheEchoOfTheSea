let buttons = document.querySelectorAll(".options");
let textBox = document.querySelector(".text-box p");

// Add event listeners for hover
buttons.forEach(button => {
    button.addEventListener("mouseover", () => {
        if (button.id === "ship1") {
            textBox.textContent = "The Black Pearl. Choose this vessel if you're prepared to live life on the edge, embracing the exhilarating spirit of piracy and embarking on an adventure like no other!";
        } else if (button.id === "ship2") {
            textBox.textContent = "The Voyager. Choose the ship if you're eager to experience the thrill of speed and the joy of sailing with the wind at your back on a voyage filled with endless possibilities!";
        } else if (button.id === "ship3") {
            textBox.textContent = "The Golden Horizon. Choose this ship if you're ready to embrace the thrill of the unknown and set sail on an unforgettable adventure of exploration and wonder!";
        }
    });

    button.addEventListener("mouseout", () => {
        textBox.textContent = "Click on a Ship to claim it!"; // Clear text when not hovering
    });
});
