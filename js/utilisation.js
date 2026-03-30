console.log("✅ utils.js is loaded");

// Use `window.dbConfig` to make it globally accessible
const dbConnectorUrl= "http://imartins01.webhosting1.eeecs.qub.ac.uk/dbConnector.php";

let dbConfig = new URLSearchParams();
dbConfig.append('hostname', 'localhost');
dbConfig.append('username', 'imartins01');
dbConfig.append('password', '6rYchm9BmDrNmKlW');
dbConfig.append('database', 'CSC1034_CW_30');