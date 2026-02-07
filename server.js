
const express = require("express");
const bodyParser = require("body-parser");
const chatRoute = require("./routes/chat");

const app = express();
app.use(bodyParser.json());

app.use("/chat", chatRoute);

app.listen(3000, () => {
  console.log("Yellow Bank Agent running on http://localhost:3000");
});
