document.addEventListener("DOMContentLoaded", () => {
    const dialogueElement = document.getElementById("dialogue"); 
    const leftSection = document.querySelector(".left-section");
    const choicesContainer = document.getElementById("choices-container"); // Choice buttons container

    //dialogue for different scenes
    const dialogues = [
        //scene 0: Tavern Entrance
        [
            "You: Look! There’s a place we can stop by and maybe get some help, let’s see who is there.",
            "*You enter the Sleepy Tavern*",
            "*You see that the tavern isn't busy but sees the bartender polishing some glasses*",
            "Random Drunk: Thanks Harold!!!!!",
            "*Harold waves the man goodbye and sees you walking in*",
            "You: mmm... must be closing up..."
        ],
        //scene 1: look-around choices
        [],
    
        //scene 2: Talking to Harold
        [
            "*You walk up to the bartender and sees that he's pouring a beer for himself*",
            "Harold: What is your business here, young sailor?",
            "You: I've been on the quest to find the Heart of the Abyss",
            "*Harold bursts out laughing*",
            "Harold: We don’t talk about the treasure cave around here, many have gone and never returned from there. Do you want to be the next?",
            "*Harold sighs*",
            "Harold: Well, it’s your choice...",
            "*He goes behind the bar and gets something from his safe* This is a map and key that I hid, it has the exact details of the location.",
            "You: Why do you have this??",
            "Harold: *Hesitates* You aren’t the only person who was curious about this. I found this outside the cave when I was wandering around the island...",
            "You: Thank you!",
            "*You start running out the door in excitement*",
            "Harold: No problem kid, Be Safe!!!"
        ]
    ]; 

     //track which scene and dialogue line we're currently on
    let sceneIndex = 0;
    let dialogueIndex = 0;
    let isTyping = false;
    let typingTimeout;

    //text ani
    function typeText(text) {
        let index = 0;
        isTyping = true;
        dialogueElement.textContent = "";

        function type() {
            if (index < text.length) {
                dialogueElement.textContent += text.charAt(index); //add next letter
                index++;
                typingTimeout = setTimeout(type, 50); //continue typing after 50ms
            } else {
                isTyping = false;//typing is done
            }
        }

        type();
    }

    //show the end button 
    function showChoices(scene) {
        choicesContainer.innerHTML = "";
        if (scene === 1) {
            // Look-around choices
            const options = [
                { text: "Look at the bar", action: () => changeSceneImage("bar") },
                { text: "Look at the seating area", action: () => changeSceneImage("seating") },
                { text: "Talk to Harold", action: () => goToHarold() }
            ];
            options.forEach(choice => {
                const button = document.createElement("button");
                button.innerText = choice.text;
                button.addEventListener("click", () => {
                    choicesContainer.innerHTML = "";
                    choice.action();
                });
                choicesContainer.appendChild(button);
            });
        } else if (scene === 2) {
            // Final scene choices
            const button = document.createElement("button");
            button.innerText = "Head to the cave";
            button.addEventListener("click", () => {
                window.location.href = "TreasureCave.html";
            });
            choicesContainer.appendChild(button);
        }
    }

    //switch case for the images for the choices
    function changeSceneImage(area) {
        switch (area) {
            case "bar":
                leftSection.style.backgroundImage = "url('images/tavernBartender.jpg')";
                break;
            case "seating":
                leftSection.style.backgroundImage = "url('images/tavernSeating.jpg')";
                break;
        }

        //show "Go back" button 
        const backButton = document.createElement("button");
        backButton.innerText = "Go back";
        backButton.addEventListener("click", () => {
            showChoices(1);
        });
        choicesContainer.innerHTML = "";
        choicesContainer.appendChild(backButton);
    }

    // 3rd choice to continue the rest of the dialogue
    function goToHarold() {
        choicesContainer.innerHTML = "";
        sceneIndex = 2;
        dialogueIndex = 0;
        leftSection.style.backgroundImage = "url('images/tavernBartender.jpg')";
        typeText(dialogues[sceneIndex][dialogueIndex]);
    }

//when player clicks on the left section the text continues onto the next and the next
    document.querySelector(".left-section").addEventListener("click", () => {
        if (sceneIndex === 1) return; // prevent clicking during look-around

        if (isTyping) {
            clearTimeout(typingTimeout);
            dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex];
            isTyping = false;
        } else {
            dialogueIndex++;

            if (dialogueIndex < dialogues[sceneIndex].length) {
                typeText(dialogues[sceneIndex][dialogueIndex]);
            } else if (sceneIndex === 0) {
                sceneIndex = 1;
                dialogueIndex = 0;
                showChoices(sceneIndex);
            } else if (sceneIndex < dialogues.length - 1) {
                sceneIndex++;
                dialogueIndex = 0;

                //change background image depending on the scene (array string)
                switch (sceneIndex) {
                    case 2:
                        leftSection.style.backgroundImage = "url('images/tavernBartender.jpg')";
                        break;
                    case 3:
                        leftSection.style.backgroundImage = "url('images/outsideTavern.jpg')";
                        break;
                    default:
                        leftSection.style.backgroundImage = "url('images/blackImage.jpg')";
                }

                setTimeout(() => {
                    typeText(dialogues[sceneIndex][dialogueIndex]);
                }, 500);
            } else {
                showChoices(sceneIndex);
            }
        }
    });

    //start the first dialogue
    typeText(dialogues[sceneIndex][dialogueIndex]);
});
