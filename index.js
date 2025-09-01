require("dotenv").config();
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});
app.get("/twitter", (req, res) => {
  res.send("ahmed@twitter.com");
});
app.get("/youtube", (req, res) => {
  res.send("<h1>ahmed@youtube.com</h1>");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
