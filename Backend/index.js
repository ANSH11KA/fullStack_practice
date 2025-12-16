const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const PORT = 8000;
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("hello ji");
});
app.post("/", (req, res) => {
  console.log(req.body);
  res.send("data recieved");
});

app.listen(PORT, () => {
  console.log(`Succesfully running at ${PORT}`);
});
