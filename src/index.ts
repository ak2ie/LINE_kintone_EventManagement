import express, { Request, Response } from "express";
import {
  middleware,
  messagingApi,
  MessageEvent,
  TextMessage,
} from "@line/bot-sdk";
const { MessagingApiClient } = messagingApi;
import dotenv from "dotenv";
dotenv.config();

const app = express();

const config = {
  channelSecret: process.env.LINE_API_SECRET || "",
};
app.post(
  "/webhook",
  middleware(config),
  async (req: Request, res: Response) => {
    const event = req.body.events[0] as MessageEvent;
    if (event === undefined) {
      // Webhook検証
      return res.status(200).end();
    }

    // 簡略化のため、テキストメッセージとして扱う
    const message = event.message as TextMessage;

    // LINE Messaging APIクライアントの初期化
    const client = new MessagingApiClient({
      channelAccessToken: process.env.LINE_ACCESS_TOKEN || "",
    });

    // メッセージ返信
    await client.replyMessage({
      replyToken: req.body.events[0].replyToken,
      messages: [
        // Flex Messageを送信
        {
          type: "flex",
          altText: "this is a flex message",
          contents: {
            type: "carousel",
            contents: [
              {
                type: "bubble",
                body: {
                  type: "box",
                  layout: "horizontal",
                  contents: [
                    {
                      type: "text",
                      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                      wrap: true,
                    },
                  ],
                },
                footer: {
                  type: "box",
                  layout: "horizontal",
                  contents: [
                    {
                      type: "button",
                      style: "primary",
                      action: {
                        type: "uri",
                        label: "Go",
                        uri: "https://example.com",
                      },
                    },
                  ],
                },
              },
              {
                type: "bubble",
                body: {
                  type: "box",
                  layout: "horizontal",
                  contents: [
                    {
                      type: "text",
                      text: "Hello, World!",
                      wrap: true,
                    },
                  ],
                },
                footer: {
                  type: "box",
                  layout: "horizontal",
                  contents: [
                    {
                      type: "button",
                      style: "primary",
                      action: {
                        type: "uri",
                        label: "Go",
                        uri: "https://example.com",
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    });
  }
);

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
