import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./src/db/dbconnect.js";

const port = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  }) 
  .catch((err) => {
    console.log("DB connection failed:", err);
  });