const express = require("express");
const server = express();

server.all("/", (req, res) => {
  res.send("Server is alive!");
});

function keepAlive() {
  server.listen(3000, () => {
    console.log("KeepAlive server started");
  });
}

module.exports = keepAlive;