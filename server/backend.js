const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json()); // parse JSON

const PORT = 5000;

// In-memory storage
let dataStore = [];

app.get("/api/data", (req, res) => {
    res.json({
        message: "Data send successfully",
        data: dataStore
    });
})

app.post("/api/data", (req, res) => {
    const { name, amount } = req.body;
    console.log("name", name)
    const newItem = {
        id: Date.now(),
        name,
        amount
    };

    dataStore.push(newItem);
log
    res.json({
        message: "Data saved successfully",
        data: newItem
    });
});
app.put("/api/data/:id", (req, res) => {
    const { name, amount } = req.body;
    const { id } = req.params;
    dataStore = dataStore.map((item) => {
        if (String(item.id) === id) return { name, amount, id }
        return item
    })
    res.json({
        message: "Data saved successfully",
        data: { name, amount, id }
    });

});
app.get("/", (req, res) => {
    res.send("Hello Anandh")
})
app.delete("/api/data/:id", (req, res) => {
    const { id } = req.params;
    dataStore = dataStore.filter((item) => (String(item.id) !== id))
    res.json({
        message: "Data deleted successfully",
        data: { id }
    });

});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
