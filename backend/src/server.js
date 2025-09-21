import express from "express";
import "dotenv/config";
import colors from "colors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import { connectDB } from "./lib/db.js";

// Rest Object
const app = express();

// Port
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cookieParser());
// Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);

// youtu.be/ZuwigEmwsTM?t=7116 1:58

// App Listen
https: app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`.bgCyan);
  // Connection DataBase
  connectDB();
});
