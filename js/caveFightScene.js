document.addEventListener("DOMContentLoaded", () => {
    const dialogueElement = document.getElementById("dialogue");
    const leftSection = document.querySelector(".left-section");
    const choicesContainer = document.getElementById("choices-container");

    // Main story scenes
    const dialogues = [
        [
            "*bee-yen and andy enter the cave and see the treasure chest, laying open, and empty*",
            "Andy and bee-yen: what on earth!",
            "*bee-yen and andy finds y/n sat holding treasure*",
            "Andy: WHAT? they got here before us..",
            "Bee-yen: we NEED that treasure",
            "*andy and bee-yen approach you*",
            "You: hey guys… what are yous doing here?",
            "Bee-yen: we want what you have, so give us it here",
            "You: NO! NO can do.",
            "You: you cant waltz in here and snatch it and run; youll have to put up a fight!",
            "*Andy begins to reach for his sword*",
            "Andy: you measily pirate… youre going to regret this!",
            "Andy: Bee-yen.. get ready, were going to mess this scallywag up!",
            "Bee-yen: and get the heart of the sea.. it belongs in our hands"
        ],
        [] // This will hold either kickDialogue or escapeDialogue
    ];

    const escapeDialogue = [
        "*You look at the pair and you decide it's not worth the risk.*",
        "You: See ya later, swamp buckets!",
        "*You run to the entrance and escape with the treasure*",
        "*Andy and Bee-Yen are left behind in the cave, baffled and defeated*",
        "*You board your ship and sail into the sunset*"
    ];

    const kickDialogue = [
        "*You kicks Andy in the shin*",
        "Andy: OWWWW!!!",
        "Bee-yen: That was low!",
        "*You laugh and make a run for it while they're distracted*",
        "*You escape, sailing away with the treasure*"
    ];

    const pirateReflectionDialogue = [
        "*You sail alone into the open sea, treasure glinting under the sunset.*",
        "You: I did it, Dad... I got the treasure. Just like you always said I would.",
        "*The ship creaks gently as the wind catches its sails.*",
        "You: Wish you were here to see it. You'd be proud... I hope.",
        "*You gazes at the Heart of the Sea, holding it up to the sky.*",
        "You: For the Pirate King... for you.",
        "*The ship disappears over the horizon as the ocean swallows the sun.*"
    ];

    let sceneIndex = 0;
    let dialogueIndex = 0;
    let isTyping = false;
    let typingTimeout;

    function typeText(text) {
        let characterName = localStorage.getItem("character") || "Y/N";
        text = text.replace(/Y\/N/g, characterName); // Replaces all "Y/N" with character's name
    
        let index = 0;
        isTyping = true;
        dialogueElement.textContent = "";
    
        function type() {
            if (index < text.length) {
                dialogueElement.textContent += text.charAt(index);
                index++;
                typingTimeout = setTimeout(type, 50);
            } else {
                isTyping = false;
            }
        }
    
        type();
    }
    

    function showChoicesForFightScene() {
        choicesContainer.innerHTML = "";
    
        const kickBtn = document.createElement("button");
        kickBtn.textContent = "Kick Them";
        kickBtn.onclick = () => {
            dialogues[1] = kickDialogue;
            startScene(1, "images/cave.jpg", false, {
                dialogue: pirateReflectionDialogue,
                bgImage: "images/winpage.webp",
                showEnd: true
            });
        };
    
        const escapeBtn = document.createElement("button");
        escapeBtn.textContent = "Run Away";
        escapeBtn.onclick = () => {
            dialogues[1] = escapeDialogue;
            startScene(1, "images/EscapeTheCave.jpg", false, {
                dialogue: pirateReflectionDialogue,
                bgImage: "images/winpage.webp",
                showEnd: true
            });
        };
    
        choicesContainer.appendChild(kickBtn);
        choicesContainer.appendChild(escapeBtn);
    }
    
    function startScene(index, bgImage, showEnd = false, nextScene = null) {
        sceneIndex = index;
        dialogueIndex = 0;
        leftSection.style.backgroundImage = `url('${bgImage}')`;
        choicesContainer.innerHTML = "";
        typeText(dialogues[sceneIndex][dialogueIndex]);

        const handleClick = () => {
            if (isTyping) {
                clearTimeout(typingTimeout);
                dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex];
                isTyping = false;
            } else {
                dialogueIndex++;
                if (dialogueIndex < dialogues[sceneIndex].length) {
                    typeText(dialogues[sceneIndex][dialogueIndex]);
                } else {
                    document.querySelector(".left-section").removeEventListener("click", handleClick);

                    if (nextScene) {
                        // Load the next dialogue scene
                        dialogues.push(nextScene.dialogue);
                        startScene(dialogues.length - 1, nextScene.bgImage, nextScene.showEnd);
                    } else if (showEnd) {
                        const endBtn = document.createElement("button");
endBtn.textContent = "End of Game";
endBtn.onclick = () => {
    window.location.href = "win.html";
};
choicesContainer.appendChild(endBtn);

                    }
                }
            }
        };

        document.querySelector(".left-section").addEventListener("click", handleClick);
    }

    document.querySelector(".left-section").addEventListener("click", () => {
        if (isTyping) {
            clearTimeout(typingTimeout);
            dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex];
            isTyping = false;
        } else {
            dialogueIndex++;
            if (dialogueIndex < dialogues[sceneIndex].length) {
                typeText(dialogues[sceneIndex][dialogueIndex]);
            } else {
                if (sceneIndex === 0) {
                    showChoicesForFightScene();
                }
            }
        }
    });

    // Start the game
    typeText(dialogues[sceneIndex][dialogueIndex]);
});
