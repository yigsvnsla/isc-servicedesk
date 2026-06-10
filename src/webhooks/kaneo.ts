// import {
//   // createConversation,
//   updateConversationStatus,
//   updateConversationPriority,
//   sendMessage,
// } from "../libredesk";
// import { mapKaneoEvent } from "../mapping";

// const WEBHOOK_SECRET = process.env.KANEO_WEBHOOK_SECRET || "";

// async function computeHmac(secret: string, data: string): Promise<string> {
//   const encoder = new TextEncoder();
//   const key = await crypto.subtle.importKey(
//     "raw",
//     encoder.encode(secret),
//     { name: "HMAC", hash: "SHA-256" },
//     false,
//     ["sign"],
//   );
//   const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
//   return Array.from(new Uint8Array(sig))
//     .map((b) => b.toString(16).padStart(2, "0"))
//     .join("");
// }

// export async function handleKaneoWebhook({
//   rawBody,
//   headers,
// }: {
//   rawBody: string;
//   headers: Record<string, string | null>;
// }): Promise<{ status: number; body: string }> {
//   const signature = headers["x-kaneo-signature"] || "";

//   if (WEBHOOK_SECRET) {
//     const expectedSig = await computeHmac(WEBHOOK_SECRET, rawBody);
//     if (expectedSig !== signature) {
//       console.error("[kaneo-webhook] Invalid signature", {
//         received: signature,
//         expected: expectedSig,
//       });
//       return { status: 401, body: "Invalid signature" };
//     }
//   }

//   let event: Record<string, unknown>;
//   try {
//     event = JSON.parse(rawBody);
//   } catch {
//     return { status: 400, body: "Invalid JSON" };
//   }

//   const action = mapKaneoEvent(event as any);
//   console.log(
//     `[kaneo-webhook] ${event.event} → ${action.type}`,
//     action.payload,
//   );

//   try {
//     switch (action.type) {
//       case "create_conversation": {
//         // const { subject, contact, message } = action.payload as any;
//         // const conv = await createConversation({
//         //   subject,
//         //   inbox_id: 1,
//         //   contact,
//         //   message,
//         // });
//         // console.log(`[kaneo-webhook] Conversation created: ${conv.uuid}`);
//         break;
//       }
//       case "update_conversation_status": {
//         const { uuid, status } = action.payload as any;
//         await updateConversationStatus(uuid, status);
//         break;
//       }
//       case "update_conversation_priority": {
//         const { uuid, priority } = action.payload as any;
//         await updateConversationPriority(uuid, priority);
//         break;
//       }
//       case "send_message": {
//         const { conversationId, content } = action.payload as any;
//         await sendMessage(conversationId, content, true);
//         break;
//       }
//       case "ignore":
//         break;
//     }
//   } catch (err) {
//     console.error("[kaneo-webhook] Error:", err);
//     return { status: 500, body: "Internal error" };
//   }

//   return { status: 200, body: "OK" };
// }
