import express from "express";
import rateLimit from "express-rate-limit";
import cors from "cors";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

// app initialization 
const app = express();

// Definitions 
const allowedOrigin=["http://localhost:3000"]
const limiter = rateLimit({  // RATE LIMITER MIDDLEWARE
max:100,
windowMs:60*60*1000, 
message:"Too many requests from this IP, please try again after an hour",
})


// built in middlewares 
app.use('/api',limiter)  
app.use(express.json());    
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: function(origin, callback){
    if(!origin) return callback(null, true);
    if(allowedOrigin.indexOf(origin) === -1){
      const msg = "The CORS policy for this site does not allow access from the specified Origin.";
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true
}));


// routes 
app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);


export default app;
 