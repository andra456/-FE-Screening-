const express = require("express");
const jsonServer = require("json-server");
const cors = require("cors");

const server = express();
const router1 = jsonServer.router("db-step1.json");
const router2 = jsonServer.router("db-step2.json");
const middlewares = jsonServer.defaults();

server.use(cors());
server.use(middlewares);

// step-1: departments + basicInfo
server.use("/api/step-1", router1);

// step-2: locations + details
server.use("/api/step-2", router2);

server.listen(4000, () => {
  console.log("API Gateway running on http://localhost:4000");
});
