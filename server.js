const express = require("express");
const app = express();

app.use(express.json());

let users = new Set();
let online = new Set();

// join
app.post("/join", (req, res) => {
    const id = req.body.id;
    users.add(id);
    online.add(id);
    res.sendStatus(200);
});

// leave
app.post("/leave", (req, res) => {
    const id = req.body.id;
    online.delete(id);
    res.sendStatus(200);
});

// stats
app.get("/stats", (req, res) => {
    res.json({
        total: users.size,
        online: online.size
    });
});

app.listen(process.env.PORT || 3000, () => console.log("Server running"));
