import db from "./db.js";
import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();   
const PORT = process.env.PORT || 5000;

db(process.env.MONGO_URI);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
