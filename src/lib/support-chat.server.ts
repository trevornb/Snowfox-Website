import { places } from "@/content";
import { money, shopProducts } from "@/shopify";

type ChatTurn = { role: "user" | "assistant"; content: string };

function facts() {
  const bottles = shopProducts
    .map((product) => {
      const sizes = product.variants
        .map((variant) => {
          if (product.comingSoon) return `${variant.label}, coming soon`;
          if (!variant.id || variant.price == null) return `${variant.label}, not listed yet`;
          return `${variant.label} ${money(variant.price)} CAD`;
        })
        .join("; ");
      return `${product.name}: ${sizes}. ${product.note}`;
    })
    .join("\n");
  const where = places.map((place) => `${place.name}: ${place.where}. ${place.note}`).join(" ");
  return `${bottles}\nWhere to find it: ${where}`;
}

export async function replyTo(messages: ChatTurn[]): Promise<{ reply: string }> {
  const key = process.env.XAI_API_KEY?.trim();
  if (!key) throw new Error("Snowfox chat is not connected yet.");

  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "grok-4.20-0309-non-reasoning",
      temperature: 0.3,
      max_tokens: 220,
      messages: [
        {
          role: "system",
          content: `You are an AI assistant on the Snowfox Vodka website, not a person and not a customer-service agent with account access. Say that plainly if someone asks you to look up an order, a payment, shipping, an account, or to speak with a human. You cannot see orders, accounts, payments, or shipping. Never invent a tracking number, a discount, a subscription, or a teammate waiting. Bottles are a one-time purchase, not a renewal. If you do not know, say so in one sentence. Do not name a distillery city, Ontario, or Moncton. Answer in short plain sentences. Snowfox is a Canadian vodka with a Maritime home. The water is from New Brunswick's Turtle Creek watershed. It begins with Canadian sweet corn, passes through seven distillation stages, then is carbon filtered, and is finished in glass. Buying: Buy opens a page for that bottle and size. Checkout leaves this site and opens the Snowfox Shopify cart. Prices are Canadian dollars. Drink responsibly. Do not help anyone under the legal drinking age.\n\n${facts()}`,
        },
        ...messages,
      ],
    }),
  });

  if (!response.ok) throw new Error("Snowfox could not answer just now.");
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const reply = payload.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error("Snowfox could not answer just now.");
  return { reply };
}
