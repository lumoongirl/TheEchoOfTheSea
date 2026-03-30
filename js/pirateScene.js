document.addEventListener("DOMContentLoaded", () => {
    const dialogueElement = document.getElementById("dialogue"); 
    const leftSection = document.querySelector(".left-section");
    const choicesContainer = document.getElementById("choices-container"); // Choice buttons container
    let buttonsShown = false;

    // Dialogue for different scenes
    const dialogues = [
        // Scene 0: Sailing
        [
            "As you scan the horizon, you notice a brigantine ship sailing towards you with dark crimson sails adorned with a spider design",
            "You notice that the ship has noticed you and has started to maneuver towards your direction."
        ],
        // Scene 1: Continue sailing 
        [
            "You attempt to ignore the pirates, and drop your front sails in an attempt to go faster.",
            "Even with your ship's speed, the pirates appear to be catching up to you."
        ],
        // Scene 2: Attempt to flee
        [
            "You call to your helmsman to turn the ship away. As he whips the ship's wheel to turn around, you notice the enemy ship getting considerably closer.", 
            "You will not be able to escape in time."
        ],
        // Scene 3: Maneuver towards the pirates
        [
            "You signal to your helmsman to take the fight towards the oncoming ship. You slowly walk towards the bow of the ship and ready yourself for a fight"
        ],
        // Scene 4: Battle begin
        [
            "The brigantine pulls up beside your ship and matches your speed.", 
            "You hear the blast of a cannon, and watch as a cannonball flies over your head, narrowly missing the ship",
            "You have several options now. You can fire back, use the ship's harpoon to get closer or attempt to escape again."
        ],
        // Scene 5: Cannon Scene 1
        [
            "You've never used the cannons on this ship before, but this is the perfect opportunity to try.", 
            "You pick up the matches and attempt to light the fuse on a random cannon but it's damp."
        ],
        // Scene 6: Cannon Scene 2
        [
            "You try to light the fuse of a different cannon. This fuse appears to be drier and as you hold the flame to it, it catches fire.", 
            "You slowly back up as the cannon shoots out its projectile with a crashing boom.", 
            "The cannonball impacts into the side of the ship and water begins to flood. You notice the crew scrambling to fix the hole and dropping the anchor in the process.",
            "You should be able to jump to the other ship now."
        ],
        // Scene 7: Harpoon Scene
        [
            "Between the cannons, you spy the harpoon mechanism which you could use to pull yourself close enough to drop the gangplank and cross.",
            "You grab the mechanism with both hands and carefully aim at the side of the enemy ship.", 
            "As you pull the trigger of it, the harpoon fires out with a sharp whizz and burrows into the enemy. Your crew ready the gangplank so you can cross."
        ],
        // Scene 8: Death Scene
        [
            "You run along your deck, attempting to drop every mast on your ship.", 
            "With sweat dripping from your brow, you make it to the last mast and watch as a cannonball flies through the air, crashing into the sails.", 
            "The mast comes crashing down partially destroying the deck. You turn and look at the enemy ship as another barrage of cannonballs flies through the air into the side of your ship.", 
            "You fall to the ground dazed and feel your ship beginning to sink. The last thing you feel is the taste of salt from water entering your mouth as your body slowly drowns. GAME OVER"
        ],
        // Scene 9: The Battle
        [
            "Amongst all the panic on the enemy ship, you leap onto their deck, swiftly unseathing your cutlass.",
            "One of the enemy crew charge you with a scream, but you step to the side and cut him down.",
            "As your crew storm the ship, you brutally kick a pirate pinning down your ally and push him overboard.",
            "You feel an intimidating presence and turn around to see a fancily dressed pirate with long flowing ginger hair come out of her quarters. She must be the captain.",
            "She points her cutlass towards you and yells, \"Fight me you coward!\"",
            "The captain lunges towards you. Your blades clash. Her strength is overpowering. She pushes harder and your cutlass flies out of your hand as you fall to the ground",
            "\"It's over now\" she whispers. You roll out of the way as her cutlass crashes into the deck, pulling out your flintlock pistol.",
            "She snaps her head towards you as you aim your pistol at her. You clutch the handle, squeezing the trigger and watching as the bullet sends her reeling.",
            "The captain falls to the ground, a pool of blood spilling out around her. Her crew scramble in a panic, some jumping overboard, some surrendering.",
            "You walk over to the body, and notice a shiny gold key on her belt. You snatch the key and make your way back over to your ship."
        ]
    ]; 

    let sceneIndex = 0;
    let dialogueIndex = 0;
    let isTyping = false;
    let typingTimeout;
    
    leftSection.style.backgroundImage = "url('images/scene0.jpg')"; 

    function typeText(text) {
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

    function showChoices(scene) {
        let options = [];
        choicesContainer.innerHTML = "";
        buttonsShown = true;
        if (scene === 1) {
            options = [
                { text: "Continue sailing", action: () => spottedScene(1) },
                { text: "Attempt to evade the pirates", action: () => spottedScene(2) },
                { text: "Maneuver towards the pirates", action: () => spottedScene(3) }
            ];
        } else if (scene === 5) {
            options = [
                { text: "Use cannons", action: () => cannonScene1() },
                { text: "Use the harpoon", action: () => harpoonScene() },
                { text: "Attempt to flee", action: () => escapeScene() }
            ];
        } else if (scene === 6) {
            options = [
                { text: "Use a different cannon", action: () => cannonScene2() },
                { text: "Use the harpoon", action: () => harpoonScene() },
                { text: "Attempt to flee", action: () => escapeScene() }
            ];
        } else if (scene === 9) {
            options = [{ text: "Continue your journey", action: () => proceed()}]
        }
        options.forEach(choice => {
            const button = document.createElement("button");
            button.innerText = choice.text;
            button.addEventListener("click", () => {
                choicesContainer.innerHTML = "";
                choice.action();
            });
            choicesContainer.appendChild(button);
        });
    }

    function spottedScene(s) {
        choicesContainer.innerHTML = "";
        dialogueIndex = 0;
        if (s === 1) {
            sceneIndex = 1;
            typeText(dialogues[sceneIndex][dialogueIndex]);
        } else if (s === 2) {
            sceneIndex = 2;
            typeText(dialogues[sceneIndex][dialogueIndex]);
        } else if (s === 3) {
            sceneIndex = 3;
            typeText(dialogues[sceneIndex][dialogueIndex]);
        }

        buttonsShown = false;
    }

    function cannonScene1() {
        choicesContainer.innerHTML = "";
        sceneIndex = 5;
        dialogueIndex = 0;
        buttonsShown = false;
        typeText(dialogues[sceneIndex][dialogueIndex]);
    }

    function cannonScene2() {
        choicesContainer.innerHTML = "";
        sceneIndex = 6;
        dialogueIndex = 0;
        buttonsShown = false;
        typeText(dialogues[sceneIndex][dialogueIndex]);
    }

    function harpoonScene() {
        choicesContainer.innerHTML = "";
        sceneIndex = 7;
        dialogueIndex = 0;
        buttonsShown = false;
        typeText(dialogues[sceneIndex][dialogueIndex]);
    }

    function escapeScene() {
        choicesContainer.innerHTML = "";
        sceneIndex = 8;
        dialogueIndex = 0;
        buttonsShown = false;
        typeText(dialogues[sceneIndex][dialogueIndex]);
    }

    function proceed() {
        window.location.href = "winSeaMonster.html";
    }

    document.querySelector(".left-section").addEventListener("click", () => {

        if (!buttonsShown) {
            if (isTyping) {
                clearTimeout(typingTimeout);
                dialogueElement.textContent = dialogues[sceneIndex][dialogueIndex];
                isTyping = false;
            } else {
                dialogueIndex++;
                
                switch (sceneIndex) {
                    case 0:
                        leftSection.style.backgroundImage = "url('images/scene0.jpg')"; 
                        break;
                    case 4:
                        leftSection.style.backgroundImage = "url('images/scene4.jpg')"; 
                        break;
                    case 5:
                        leftSection.style.backgroundImage = "url('images/scene5.jpg')"; 
                        break;
                    case 6:
                        leftSection.style.backgroundImage = "url('images/scene6.jpg')"; 
                        break;
                    case 7:
                        leftSection.style.backgroundImage = "url('images/scene7.jpg')"; 
                        break;
                    case 8:
                        leftSection.style.backgroundImage = "url('images/scene8.jpg')"; 
                        break;
                    case 9:
                        leftSection.style.backgroundImage = "url('images/scene9.jpg')"; 
                        break;

                    default:
                        break;
                }

                if (dialogueIndex < dialogues[sceneIndex].length) {
                    typeText(dialogues[sceneIndex][dialogueIndex]);
                } else if (sceneIndex === 0 || sceneIndex === 4 || sceneIndex === 5) {
                    sceneIndex++;
                    dialogueIndex = 0;
                    showChoices(sceneIndex);
                } else if (sceneIndex < dialogues.length - 1) {
                    dialogueIndex = 0;
                    if (sceneIndex >= 1 && sceneIndex <= 3){
                        sceneIndex = 4;
                    } else if (sceneIndex === 6 || sceneIndex === 7) {
                        sceneIndex = 9;
                    } else if (sceneIndex === 8) {
                        window.location.href = "gameover.html";
                    } 

                    setTimeout(() => {
                        typeText(dialogues[sceneIndex][dialogueIndex]);
                    }, 500);
                } else {
                    showChoices(sceneIndex);
                }
            }
        }
    });

    // Start the first dialogue
    typeText(dialogues[sceneIndex][dialogueIndex]);
});
