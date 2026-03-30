dbConfig = new URLSearchParams();
    dbConfig.append('hostname', 'localhost');
    dbConfig.append('username', 'imartins01');
    dbConfig.append('password', '6rYchm9BmDrNmKlW');
    dbConfig.append('database', 'CSC1034_CW_30');
    dbConnectorUrl = 'https://imartins01.webhosting1.eeecs.qub.ac.uk/dbConnector.php';

    async function saveGame(){
        //STOP TIMER AND STORE IT
        clearInterval(timer);
       //sessionStorage.setItem("time", totalseconds);

let eventID = sessionStorage.getItem("eventID");
let gameID = sessionStorage.getItem("gameID");
let totalseconds = sessionStorage.getItem("time");
totalseconds

let sqlQuery = `UPDATE gameTBL SET eventID = ${eventID}, timeTaken=${totalseconds} WHERE gameID = ${gameID}`;
    try {
        dbConfig.set("query", sqlQuery); // Ensure `dbConfig` is valid
        //Log Query
        console.log(dbConfig.toString());
    } catch (error) {
        console.error("Error setting query in dbConfig:", error);
        return; // Exit if there's an error
    }

    try {
        let response = await fetch(dbConnectorUrl, {
            method: "POST",
            body: dbConfig
        });

        let result = await response.json();
        console.log("response processed");

        if (result.success) {
            console.log("response success");

            // ✅ NEW: redirect ALL users to the game (main menu)
            window.location.href = "index.html";

        }
    } catch (error) {
        console.error("Error during preferances:", error);
    }
};