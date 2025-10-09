const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // allow all origins (for development)
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("hello world");
})
app.get("/api/test", (req, res) => {
    res.json({ message: "Backend is working!" });
});

app.get("/heartbeat", (req, res) => {
  console.log("💓 Heartbeat received at", new Date().toLocaleString());
  res.send("Server is alive 👍");
});

app.listen(process.env.PORT || 3000, () => console.log("Server running"));
