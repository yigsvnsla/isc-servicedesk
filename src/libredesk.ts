import { LIBREDESK_EVENTS, LIBREDESK_EVENTS_TAGS } from "./enums/libredesk.enum";
import { LibredeskWebhook } from "./core/LibredeskWebhook";
import { WebhookTestStrategy } from "./strategies/libredesk/test.strategy";
import { ConversationCreatedStrategy } from "./strategies/libredesk/create-conversation.strategy";

// const LIBREDESK_API_URL =
//   process.env.LIBREDESK_API_URL || "http://libredesk:9090/api/v1";
// const LIBREDESK_API_KEY = process.env.LIBREDESK_API_KEY || "";
// const LIBREDESK_API_SECRET = process.env.LIBREDESK_API_SECRET || "";

// const authHeader =
//   LIBREDESK_API_KEY && LIBREDESK_API_SECRET
//     ? {
//         Authorization: `Basic ${btoa(`${LIBREDESK_API_KEY}:${LIBREDESK_API_SECRET}`)}`,
//       }
//     : {};

// interface ConversationPayload {
//   subject: string;
//   inbox_id?: number;
//   contact?: { email: string; first_name?: string; last_name?: string };
//   message?: { content: string; content_type?: string };
// }

// async function libredeskFetch<T>(
//   path: string,
//   options: RequestInit = {},
// ): Promise<T> {
//   const res = await fetch(`${LIBREDESK_API_URL}${path}`, {
//     ...options,
//     // headers: {
//     //   "Content-Type": "application/json",
//     //   ...authHeader,
//     //   ...options.headers,
//     // },
//   });
//   if (!res.ok) {
//     const body = await res.text();
//     throw new Error(`LibreDesk API ${res.status}: ${body}`);
//   }
//   return res.json();
// }

// export async function createConversation(
//   data: ConversationPayload
// ): Promise<{ uuid: string; id: number }> {
//   return libredeskFetch("/conversations", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });
// }

// export async function updateConversationStatus(
//   uuid: string,
//   status: string,
// ): Promise<void> {
//   await libredeskFetch(`/conversations/${uuid}/status`, {
//     method: "PUT",
//     body: JSON.stringify({ status }),
//   });
// }

// export async function updateConversationPriority(
//   uuid: string,
//   priority: string,
// ): Promise<void> {
//   await libredeskFetch(`/conversations/${uuid}/priority`, {
//     method: "PUT",
//     body: JSON.stringify({ priority }),
//   });
// }

// export async function sendMessage(
//   conversationId: number,
//   content: string,
//   private_: boolean = false,
// ): Promise<void> {
//   await libredeskFetch(`/conversations/${conversationId}/messages`, {
//     method: "POST",
//     body: JSON.stringify({ content, private: private_ }),
//   });
// }

export const LibredeskStrategyRegistry = new Map<string, LibredeskWebhook>([
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.TEST],
    LibredeskWebhook.build(new WebhookTestStrategy()),
  ],
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.CONVERSATION_CREATED],
    LibredeskWebhook.build(new ConversationCreatedStrategy()),
  ],
]);
