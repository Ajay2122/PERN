import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./src/config/db.js";

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json(
    "(Get-PSReadLineOption).HistorySavePath & Get-Content (Get-PSReadLineOption).HistorySavePath",
  );
});

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is running on PORT ${port}`);
});
