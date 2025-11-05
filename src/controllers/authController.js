import db from '../config/db.js';
import { getRequestBody } from '../utils/bodyParser.js';
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";


export const registerUser = async (req, res) => {
    try {
        const data = await getRequestBody(req);
        const {name, email, password} = data;

        console.log(`email ${email}`);
        console.log(`name ${name}`);
        console.log(`password ${password}`);

        if(!name || !email || !password) {
            res.writeHead(400, { "Content-Type": "application/json"});
            res.end(JSON.stringify({ message: "All fields are required"}));
            return;
        }

        db.query("SELECT * FROM users where email=?", [email], async(err, results) => {
            if (err) throw err;

            if(results.length > 0) {
                res.writeHead(400, {"Content-Type": "application/json"});
                res.end(JSON.stringify({ message: "User already exists!"}));
                return;
            }
            
            const hashPassword = await bcrypt.hash(password, 10);

            db.query(
                "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
                [name, email, hashPassword],
                (err, results) => {
                    if (err) throw err;

                    res.writeHead(201, { "Content-Type": "application/json"});
                    res.end(JSON.stringify({ message: "User registered successfully"}));
                }
            )
        });
    } catch(error) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Server error", error: error.message }));
    }
}

export const loginUser = async (req, res) => {
  try {
    const data = await getRequestBody(req);
    const { email, password } = data;

    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (err) throw err;

      if (result.length === 0) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid credentials" }));
        return;
      }

      const user = result[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid credentials" }));
        return;
      }

       // ✅ Generate JWT token
      const token = jwt.sign(
        { id: user.id, email: user.email },      // payload
        process.env.JWT_SECRET,                  // secret key
        { expiresIn: "1hr" } // expiry
      );

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Login successful", token: token, user: { id: user.id, name: user.name } }));
    });
  } catch (error) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Server error", error: error.message }));
  }
};
