import { createServerFn } from "@tanstack/react-start";

export type ChatRole = "user" | "assistant";

export type ChatTurn = {
  role: ChatRole;
  content: string;
};

export const askSnowfox = createServerFn({ method: "POST" })
  .validator((input: { messages: ChatTurn[] }) => {
    if (!input || !Array.isArray(input.messages)) throw new Error("Missing messages");
    const messages = input.messages
      .filter((turn) => turn && (turn.role === "user" || turn.role === "assistant") && typeof turn.content === "string")
      .slice(-8)
      .map((turn) => ({ role: turn.role, content: turn.content.trim().slice(0, 500) }))
      .filter((turn) => turn.content);
    if (!messages.length || messages[messages.length - 1]?.role !== "user") {
      throw new Error("Say something first");
    }
    return { messages };
  })
  .handler(async ({ data }) => {
    const { replyTo } = await import("./support-chat.server.ts");
    return replyTo(data.messages);
  });
