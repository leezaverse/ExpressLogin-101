const express = require("express");
const app = express();
// API code 

const cred = {
    "leeza" : "leeza1",
    "utsav" : "Hello"
};

function verifyCred(req, res){
    const uName = req.query.userName;
    const pswd = req.query.password;

    console.log(`using inputs - ${uName} and ${pswd}`);

    if(cred[uName] != null && cred[uName] == pswd){
        res.send("credentials verified");
    }
    else{
        res.send("credentials invalid");
    }
}

app.get('/verify', verifyCred);

// Server code below
const PORT = 2026;
app.listen(PORT, () => {
    console.log(`hey server is running at ${PORT}`);
})
