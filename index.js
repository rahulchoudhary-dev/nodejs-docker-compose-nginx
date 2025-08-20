const express = require("express");

const app = express();

console.log("process.env.myapp", process.env.myapp);

app.get("/", (req, res) => {
  return res.send(`hello 123 245 ${process.env.myapp}`);
});

app.listen(8080, () => {
  console.log("Server up and running port:8080");
});
