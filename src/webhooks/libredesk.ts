import { LibredeskStrategyRegistry } from "../libredesk";
import { EnvSchema } from "../schemas/env.schema";
import { HeadersSchema } from "../schemas/headers.schema";
import { WebhookPayload } from "../schemas/libredesk.schema";
import {
  computeHmac,
  extractSignatureFromHeaders,
} from "../utils/libredesk.utils";

export interface HandleLibredeskWebhookResponse {
  status: number;
  body: string;
}

export interface HandleLibredeskWebhookParams {
  env: EnvSchema;
  headers: HeadersSchema;
  body: WebhookPayload<unknown>;
}

type HandleLibredeskWebhook = (
  params: HandleLibredeskWebhookParams,
) => Promise<HandleLibredeskWebhookResponse>;

export const handleLibredeskWebhook: HandleLibredeskWebhook = async ({
  headers,
  env,
  body,
}) => {
  console.log("[libredesk-webhook] Verifying webhook signature...");

  const rawBody = JSON.stringify(body);
  const secret = env.LIBREDESK_WEBHOOK_SECRET;

  const [expectedSig, receivedSig] = await Promise.all([
    computeHmac(secret, rawBody),
    extractSignatureFromHeaders(headers),
  ]);

  if (expectedSig !== receivedSig) {
    console.error("[libredesk-webhook] Invalid signature", {
      received: receivedSig,
      expected: expectedSig,
    });
    return { status: 401, body: "Invalid signature" };
  }

    console.log("[libredesk-webhook] Valid webhook signature...");


  const strategy = LibredeskStrategyRegistry.get(body.event);

  if (!strategy) {
    console.error("[libredesk-webhook] No strategy found for event", {
      event: body.event,
    });
    return { status: 400, body: "Invalid event" };
  }

  await strategy.handle(body);

  return { status: 200, body: "OK" };
};

// export async function handleLibredeskWebhook({
//   rawBody,
//   headers,
// }: HandleLibredeskWebhookParams): Promise<{ status: number; body: string }> {
//   const signature = headers["x-libredesk-signature"] || "";
//   const receivedSig = signature.replace("sha256=", "");

//   if (WEBHOOK_SECRET) {
//     const expectedSig = await computeHmac(WEBHOOK_SECRET, rawBody);
//     if (expectedSig !== receivedSig) {
//       console.error("[libredesk-webhook] Invalid signature", {
//         received: receivedSig,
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

//   const action = mapLibredeskEvent(event as any);
//   console.log(
//     `[libredesk-webhook] ${event.event} → ${action.type}`,
//     action.payload,
//   );

//   try {
//     switch (action.type) {
//       case "create_task": {
//         const { projectId, title, description, status, priority } =
//           action.payload as any;
//         await createTask(projectId, { title, description, status, priority });
//         break;
//       }
//       case "update_task_status": {
//         const { taskId, status } = action.payload as any;
//         await updateTaskStatus(taskId, status);
//         break;
//       }
//       case "update_task_priority": {
//         const { taskId, priority } = action.payload as any;
//         await updateTaskPriority(taskId, priority);
//         break;
//       }
//       case "update_task_title": {
//         const { taskId, title } = action.payload as any;
//         await updateTaskTitle(taskId, title);
//         break;
//       }
//       case "add_comment": {
//         const { taskId, content } = action.payload as any;
//         await addComment(taskId, { content });
//         break;
//       }
//       case "ignore":
//         break;
//     }
//   } catch (err) {
//     console.error("[libredesk-webhook] Error:", err);
//     return { status: 500, body: "Internal error" };
//   }

//   return { status: 200, body: "OK" };
// }
