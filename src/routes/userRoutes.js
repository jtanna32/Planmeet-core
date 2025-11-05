import { verifyToken } from "../utils/authMiddleware.js";

export const handleUserProfile = (req, res) => {
  try {
    const decoded = verifyToken(req, res);
  if (!decoded) return; // Token verification failed; response already sent

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "User Profile fetched Successfully",
      user: decoded,
    })
  );
  } catch (error) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Server error", error: error.message }));
  }     
};
