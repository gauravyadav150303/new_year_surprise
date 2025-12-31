const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/", (_, res) =>
  res.sendFile(__dirname + "/public/index.html")
);

app.get("/surprise", (_, res) =>
  res.sendFile(__dirname + "/public/surprise.html")
);

app.listen(3000, () =>
  console.log("❤️ Live at http://localhost:3000")
);