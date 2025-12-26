import jwt from "jsonwebtoken";
import  User  from "../models/user.model.js";

const ensureAuth = async (req, res, next) => {
  const auth = req.headers.authorization;

  //  Header check
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Not authorized, token missing",
    });
  }

  //  Token extract
  const token = auth.split(" ")[1];

  try {
    //  Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //  Attach user 
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        message: "User no longer exists",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export { ensureAuth };
