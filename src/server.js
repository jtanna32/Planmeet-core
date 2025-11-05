import http from "http";
import dotenv from "dotenv";
import db from "./config/db.js";
import { registerUser, loginUser } from "./controllers/authController.js";
import { getProfile } from "./controllers/userController.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

const server = http.createServer(async (req, res) => {
  // Route handling
  if (req.url === "/api/auth/register" && req.method === "POST") {
    await registerUser(req, res);
  } 
  else if (req.url === "/api/auth/login" && req.method === "POST") {
    await loginUser(req, res);
  } else if(req.url === "/api/user/profile" && req.method === "GET") {
    getProfile(req, res);
  } else if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("🚀 PlanMeet Node.js API running...");
  } 
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route not found" }));
  }
});

server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
