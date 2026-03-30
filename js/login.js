// Clear session storage to start fresh
sessionStorage.clear();

let userId;

//SETTING UP dbConfig and ConnectorUrl
let dbConfig = new URLSearchParams();
    dbConfig.append('hostname', 'localhost');
    dbConfig.append('username', 'imartins01');
    dbConfig.append('password', '6rYchm9BmDrNmKlW');
    dbConfig.append('database', 'CSC1034_CW_30');
    const dbConnectorUrl = 'https://imartins01.webhosting1.eeecs.qub.ac.uk/dbConnector.php';

// Toggle visibility between login and register forms
function toggleForms() {
    document.getElementById("loginContainer").classList.toggle("hidden");
    document.getElementById("registerContainer").classList.toggle("hidden");
}

// Optional: log current sessionStorage state (for debugging)
function printSessionStorage() {
    console.log("Session Storage Items:");
    for (let i = 0; i < sessionStorage.length; i++) {
        let key = sessionStorage.key(i);
        let value = sessionStorage.getItem(key);
        console.log(`${key}: ${value}`);
    }
}

// --- LOGIN FUNCTIONALITY ---
document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let sqlQuery = `SELECT userID, username FROM usersTBL WHERE username = '${username}' AND password = '${password}'`;

    dbConfig.append('query', sqlQuery);
    //Logs dbConfig
    console.log(dbConfig.toString());

    try {
        let response = await fetch(dbConnectorUrl, {
            method: "POST",
            body: dbConfig
        });

        let result = await response.json();
        console.log("Response processed");

        if (result.success && result.data.length>0) {
            console.log("Response Success");
            dbConfig.delete('query', sqlQuery);
            let user = result.data[0];
            sessionStorage.setItem("userID", user.userID);
            sessionStorage.setItem("username", user.username);

            // ✅ NEW: redirect ALL users to the game (intro scene)
            window.location.href = "index.html";

        } else {
            document.getElementById("loginMessage").textContent = "Invalid username or password.";
        }
    } catch (error) {
        console.error("Error during login:", error);
        document.getElementById("loginMessage").textContent = "Something went wrong. Try again.";
    }
});

// --- REGISTER FUNCTIONALITY ---
document.getElementById("registerForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        document.getElementById("registerMessage").textContent = "Passwords do not match.";
        return;
    }

    // Check for duplicate username
    let selectQuery = `SELECT userID FROM usersTBL WHERE username = '${username}'`;
    dbConfig.append("query", selectQuery);
    console.log(dbConfig.toString());

    try {
        let checkResponse = await fetch(dbConnectorUrl, {
            method: "POST",
            body: dbConfig
        });

        let checkResult = await checkResponse.json();
        console.log("Response processed");

        if (checkResult.success && checkResult.data.length > 0) {
            console.log("Response success");
            dbConfig.delete("query", selectQuery);
            document.getElementById("registerMessage").textContent = "Username already exists.";
            return;
        }
    } catch (error) {
        console.error("Error checking existing users:", error);
        document.getElementById("registerMessage").textContent = "Something went wrong. Try again.";
        return;
    }

    // Insert new user
    let insertQuery = `INSERT INTO usersTBL (username, password) VALUES ('${username}', '${password}')`;
    dbConfig.append("query", insertQuery);
    console.log(dbConfig.toString());
    

    try {
        let insertResponse = await fetch(dbConnectorUrl, {
            method: "POST",
            body: dbConfig
        });

        let insertResult = await insertResponse.json();
        console.log("Response processed");

        if (insertResult.success) {
            // ✅ NEW: After successful registration, log them in and redirect
            console.log("Response success");
            dbConfig.delete("query", insertQuery);
            document.getElementById("registerMessage").textContent = "Registration successful!";
            sessionStorage.setItem("username", username); // optional
            // Fetch the new user's ID
            let fetchIdQuery = `SELECT userID FROM usersTBL WHERE username = '${username}'`;
            dbConfig.append("query", fetchIdQuery);
            console.log(dbConfig.toString());

            let fetchIdResponse = await fetch(dbConnectorUrl, {
                method: "POST",
                body: dbConfig
            });
            let fetchIdResult = await fetchIdResponse.json();
            console.log("Response processed");
            if (fetchIdResult.success && fetchIdResult.data.length > 0) {
                console.log("Response success");
                dbConfig.delete("query", fetchIdQuery);
                sessionStorage.setItem("userID", fetchIdResult.data[0].userID);
              userId = fetchIdResult.data[0].userID;
            }
            //window.location.href = "index.html";
        } else {
            document.getElementById("registerMessage").textContent = "Error registering user.";
        }
    } catch (error) {
        console.error("Error during registration:", error);
        document.getElementById("registerMessage").textContent = "Something went wrong. Try again.";
    }

    //ADDING USER INTO USER PREFERENCES
    let preferencesQuery = `INSERT INTO userPreferencesTBL (userID, contrastMode) VALUES('${userId}', '0')`;
    dbConfig.append('query', preferencesQuery);
    console.log(dbConfig.toString());

    try {
        let preferencesResponse = await fetch(dbConnectorUrl, {
            method: "POST",
            body: dbConfig
        });

        let preferencesResult = await preferencesResponse.json();
        console.log("Response processed");

        if (preferencesResult.success) {
            // ✅ NEW: After successful registration, log them in and redirect
            console.log("Response success");
            dbConfig.delete("query", preferencesQuery);
            window.location.href = "index.html";
        } else {
            document.getElementById("registerMessage").textContent = "Error with preferences user.";
        }
    } catch (error) {
        console.error("Error during preferences:", error);
        document.getElementById("registerMessage").textContent = "Something went wrong. Try again.";
    }
});
