import express, { Request, Response } from "express";
import { middleware } from "@line/bot-sdk";
import dotenv from "dotenv";
dotenv.config();

const app = express();

const config = {
  channelSecret: process.env.LINE_API_SECRET || "",
};
app.post("/webhook", middleware(config), (req: Request, res: Response) => {});

app.get("/", (request: Request, response: Response) => {
  response.status(200).send("Hello, World!");
});

const port = process.env.PORT || 3000;
app
  .listen(port, () => {
    console.log("Server is running on port", port);
  })
  .on("error", (err: Error) => {
    throw new Error(`Server failed to start: ${err.message}`);
  });
