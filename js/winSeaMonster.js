document.addEventListener("DOMContentLoaded", () => {
    const dialogueElement = document.getElementById("dialogue");
    const leftSection = document.querySelector(".left-section");

    // Dialogue for different scenes
    const dialogues = [
        // Scene 1: Tavern Entrance
        [
            "Congratulations you won! Check your inventory, there you will see a new key. This item may come in handy later in your journey...",
            "Checkout your stats as well, your skills have increased from battling against the sea monster",
            "Land Ahoy! Look in the distance there's the treasure island!"
        ],

        ["You've reached the island at last! Before diving into the wild unknown, you should make your first stop at the island's infamous tavern. Every adventurer knows that’s where you’ll hear the juiciest whispers and gather leads on the treasure’s whereabouts. A mug of rum and a word with the locals might just reveal secrets no map could ever tell.",
        "Are you ready to see what tales the tavern holds?",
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
            addButton("Enter Tavern", "tavernScene.html");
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

                //change scene
                if(sceneIndex==1){
                    leftSection.style.backgroundImage = "url('images/island.jpg')";
                }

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