import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// User Registration Controller
const SignUp= async (req, res) => {
    try {
        const { username, email, password } = req.body;
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const newUser = new User({ username, email, password });
        newUser.password = await bcrypt.hash(password,10)
        await newUser.save();
        res.status(201).json({ message: "User registered successfully", user: newUser });
        
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

// User Login Controller
const Login= async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ message: "Something Went Wrong!" });
        }

        const isPasswordCorrect= await bcrypt.compare(password,existingUser.password)
        if(!isPasswordCorrect){
            return res.status(400).json({ message: "Something Went Wrong!" });
        }   

        const jwToken= jwt.sign({email:existingUser.email,id:existingUser._id},process.env.JWT_SECRET,{expiresIn:"24h"})

        res.status(200).json({ message: "Login successful", user: existingUser, token: jwToken });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}



export { SignUp, Login };



 