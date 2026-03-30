document.addEventListener("DOMContentLoaded", () => {
    const dialogueElement = document.getElementById("dialogue"); 
    const leftSection = document.querySelector(".left-section");
    const choicesContainer = document.getElementById("choices-container"); // Choice buttons container

    // Dialogue for different scenes
    const dialogues = [
        [ // Scene 0
            "You: Finally!! We have gotten to the cave, let’s go inside and see what we can find.",
            "You: It seems really dark in here, but I am sure that there is definitely something worth discovering inside.",
            "*You look around and scurry looking for something*",
            "You: There's so much depth to this cave, it feels almost never-ending",
            "You: What’s that glow? It seems that there’s something there...",
            "*Finds a chest buried in the ground*",
            "You: It’s a chest!! I wonder if there’s anything inside it???",
            "*Starts digging up the chest excitedly but it is locked*",
          ],
          [ // Scene 1
            "You: I want to try opening this chest, but I am not sure how I will do that.",
            "You: I must find a way though, I feel like I am so close now!! I am almost at the treasure!",
            "You: I wonder if I should open it or think about this first...There could possibly be traps to opening this chest",
            "You: Let me think this through, maybe I should just go for it and see what happens,",
            "You: I have made it this far surely I won't stop here, let me try.",
            "*You hit the chest and tries to open it*",
            "You: Okay, nothing happened, I will just keep cracking at the exterior of the chest in the hopes that it will open up.",
            "Mysterious Voice: ‘Only the brave may unlock this treasure. Do you wish to play to continue the game?’",
            "*You look at the key necklace and take it off*",
            "You: My father gave me this for a reason..."
          ],
          [ // Scene 2 (Instructions + button)
            "Instructions: To open the chest you must drag each key to the correct keyhole, but be careful as you will only have 30 seconds to get them right! You can click the 'Check Answer' button after you've placed all the keys in the keyholes to check if they are in the right order. You can try as many times until the time runs out!"
          ]
    
    ]; 

   // Choices for different scenes
   const choices = {
    2: [
        { text: "Start Minigame", link: "treasureChest.html" },
    ],
};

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
        }
    }

    type();
}

function showChoices(scene) {
    choicesContainer.innerHTML = ""; // Clear any previous choices
    if (choices[scene]) {
        choices[scene].forEach(choice => {
            const button = document.createElement("button");
            button.innerText = choice.text;
            button.addEventListener("click", () => {
                window.location.href = choice.link;
            });
            choicesContainer.appendChild(button);
        });
    }
}

document.querySelector(".left-section").addEventListener("click", () => {
    if (isTyping) {
        // Skip typing animation and show full text instantly
        clearTimeout(typingTimeout); 
        dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex]; 
        isTyping = false; // Mark as finished
    } else {
        // Move to next dialogue or scene
        dialogueIndex++;

        if (dialogueIndex < dialogues[sceneIndex].length) {
            typeText(dialogues[sceneIndex][dialogueIndex]);
        } else if (sceneIndex < dialogues.length - 1) { 
            // Transition to the next scene
            sceneIndex++; // Move to next scene
            dialogueIndex = 0; // Reset dialogue index
            
            // Change the background image based on the scene
            switch (sceneIndex) {
                case 1:
                    leftSection.style.backgroundImage = "url('images/Cavetreasure.jpg')"; // Talking to Harold
                    break;
                case 2:
                    leftSection.style.backgroundImage = "url('images/Cavetresure.jpg')"; // Outside the tavern
                    break;
                default:
                    leftSection.style.backgroundImage = "url('images/blackImage.jpg')"; // Fallback
            }

            // Start next scene's dialogue after a short delay
            setTimeout(() => {
                typeText(dialogues[sceneIndex][dialogueIndex]);
            }, 500);
        } else {
            // End of the scene, show choices if available
            showChoices(sceneIndex);
        }
    }
});

// Start with the first dialogue automatically
typeText(dialogues[sceneIndex][dialogueIndex]);
});
