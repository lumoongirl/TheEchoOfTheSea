document.addEventListener("DOMContentLoaded", () => {

    //get the current eventID from session storage (used to track game progress)
    let eventID = sessionStorage.getItem("eventID");
    console.log(eventID);
      //overwrite eventID with 1 
    eventID = 1;
    sessionStorage.setItem("eventID", eventID);
    
    //grab HTML elements needed for interaction
        const dialogueElement = document.getElementById("dialogue");
        const leftSection = document.querySelector(".left-section");
        const choicesContainer = document.getElementById("choices-container");
        const saveExitBtn = document.getElementById("saveExitBtn");
    
        //array of strings for the dialogue
        const dialogues = [
            [
                "You have been a fisherman your entire life, you have been dreaming to be a pirate since you were told the ancient tale of Morningstar…",
                "*You sigh and touch your key necklace*",
                "You: one day, i'll get out of this island and be the greatest...",
                "you were fishing this morning… but suddenly you overhear an argument going on*",
                "Bee-Yen: Who would even take this crappy boat?!",
                "Andy: We need to find someone!"
            ],
            [
                "*You walk up to the two people arguing*",
                "You: hey… I overheard you guys need someone to take your boat off your hands",
                "*Bee-yen and Andy look at each other and look back at you in a funny way*",
                "Bee-yen: Well we can offer you this boat...for 20 ruplos and a quest",
                "You: Perfect I have that! *gives 20 ruplos*",
                "Bee-yen: before you get on your new boat, theres a quest, do you know about the Heart of the Sea? ",
                "You: of course!",
                "Bee-Yen: well, we need you to go to the Dreadwake Isle",
                "You: The cursed Island?! No way!",
            ],
            [
                "Andy: well then I guess you dont want the boat",
                "You: no.. i do, fine I will",
                "Andy: Perfect!"
            ]
        ];
     //choices to display at the end of a scene
        const choices = {
            2: [
                { text: "Begin the Journey", link: "pickShip.html" },
            ]
        };
    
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
                    isTyping = false; //typing is done
                }
            }
    
            type();
        }
    
        //show the end button 
        function showChoices(scene) {
            choicesContainer.innerHTML = "";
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
    
        //when player clicks on the left section the text continues onto the next and the next
        leftSection.addEventListener("click", () => {
            if (isTyping) {
                clearTimeout(typingTimeout);
                dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex];
                isTyping = false;
            } else {
                dialogueIndex++;
    
                if (dialogueIndex < dialogues[sceneIndex].length) {
                    typeText(dialogues[sceneIndex][dialogueIndex]);
                } else if (sceneIndex < dialogues.length - 1) {
                    sceneIndex++;
                    dialogueIndex = 0;
    
                    //change background image depending on the scene (array string)
                    switch (sceneIndex) {
                        case 1:
                            leftSection.style.backgroundImage = "url('images/Bee-yencartoon.jpeg')";
                            break;
                        case 2:
                            leftSection.style.backgroundImage = "url('images/Andycartoon.png')";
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
    
        typeText(dialogues[sceneIndex][dialogueIndex]);
    
    
    });
    