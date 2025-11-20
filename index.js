const express = require("express");
const app = express();

// To parse JSON request body
app.use(express.json());

app.post("/cart/total", (req, res) => {
    const items = req.body.items;

    if (!items || !Array.isArray(items)) {
        return res.status(400).json({ error: "Items array missing!" });
    }

    let total = 0;

    // Loop and calculate total
    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].qty;
    }

    res.json({ total: total });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
