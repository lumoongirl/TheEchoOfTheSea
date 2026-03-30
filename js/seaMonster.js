document.addEventListener("DOMContentLoaded", () => {
    const dialogueElement = document.getElementById("dialogue");
    const leftSection = document.querySelector(".left-section");

    // Dialogue for different scenes
    const dialogues = [
        // Scene 1: Tavern Entrance
        [
            "You have encountered a sea monster blocking your path. Its massive form threatens to capsize your ship and devour your crew. To survive, you must rally your crew, prepare your cannons, and strike at its vulnerable spots. Click to continue dialogue."
        ],
        // Explaining Game
        [
            "To defeat him you must follow these instructions:",
            "When the sea monster jumps out of the water you must fire your cannon (click the sea monster) before he attacks you.",
            "When he attacks you it will cause damage to your ship. There will be a Ship Condition Bar which will decrease when the monster attacks.",
            "If the Ship Condition Bar decreases completely, the ship will sink and you and your crew will perish!",
            "But hit him enough times and you will defeat the sea monster.",
            "Good luck!",
            ""
        ]
    ];

    let sceneIndex = 0; // Current scene
    let dialogueIndex = 0; // Current dialogue line
    let isTyping = false;
    let typingTimeout; // Stores typing timeout for skipping

    function typeText(text) {
        let index = 0;
        isTyping = true;
        dialogueElement.textContent = ""; // Clear previous text

        function type() {
            if (index < text.length) {
                dialogueElement.textContent += text.charAt(index);
                index++;
                typingTimeout = setTimeout(type, 50); // Typing speed
            } else {
                isTyping = false; // Typing complete
                checkForEndOfDialogue(); // Check if we need to add the button
            }
        }

        type();
    }

    function checkForEndOfDialogue() {
        if (sceneIndex === dialogues.length - 1 && dialogueIndex === dialogues[sceneIndex].length - 1) {
            // All dialogues have been displayed, so add the button
            addButton("Begin Battle", "seaMonsterGame.html");
        }
    }

    function addButton(name, location) {
        const button = document.createElement("button");
        button.textContent = name;
        button.style.margin = "5px";
        button.style.padding = "10px"; 
        button.style.background = "#d4af37"; 
        button.style.color = "black"; 
        button.style.fontWeight = "bold"; 
        button.style.borderRadius = "5px";

        button.addEventListener("click", () => {
            window.location.href = location; // Replace with your desired page
        });

        document.querySelector(".choices").appendChild(button); // Append the button to the dialogue element
    }

    leftSection.addEventListener("click", () => {
        if (isTyping) {
            // Skip typing animation and show full text instantly
            clearTimeout(typingTimeout);
            dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex];
            isTyping = false; // Mark as finished
            checkForEndOfDialogue(); // Check if we need to add the button
        } else {
            // Move to next dialogue or scene
            dialogueIndex++;

            if (dialogueIndex < dialogues[sceneIndex].length) {
                typeText(dialogues[sceneIndex][dialogueIndex]);
            } else if (sceneIndex < dialogues.length - 1) {
                // Transition to the next scene
                sceneIndex++; // Move to next scene
                dialogueIndex = 0; // Reset dialogue index

                // Start next scene's dialogue after a short delay
                setTimeout(() => {
                    typeText(dialogues[sceneIndex][dialogueIndex]);
                }, 500);
            }
        }
    });

    // Start with the first dialogue automatically
    typeText(dialogues[sceneIndex][dialogueIndex]);
});