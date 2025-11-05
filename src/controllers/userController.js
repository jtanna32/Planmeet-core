import { verifyToken } from "../utils/authMiddleware.js";
import db from "../config/db.js";

export const getProfile = (req, res) => {

    const decoded = verifyToken(req, res);
    if(!decoded) return; 

    const userId = decoded.id;

    db.query("SELECT id, name, email, created_at FROM users WHERE id = ?", [userId], (err, results) => {
        if(err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Server error", error: err.message }));
            return;
        } else if(!results || results.length === 0) {
            res.weriteHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User not found" }));
            return;
        }
        const user = results[0];
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ 
            user: user
        }));
        console.log("successul api call");
    })
}