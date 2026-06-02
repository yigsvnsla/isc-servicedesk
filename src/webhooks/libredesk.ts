import { createTask, updateTaskStatus, updateTaskPriority, updateTaskTitle, addComment } from "../kaneo";
import { mapLibredeskEvent } from "../mapping";

const WEBHOOK_SECRET = process.env.LIBREDESK_WEBHOOK_SECRET || "";

async function computeHmac(secret: string, data: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function handleLibredeskWebhook({
  rawBody,
  headers,
}: {
  rawBody: string;
  headers: Record<string, string | null>;
}): Promise<{ status: number; body: string }> {
  const signature = headers["x-libredesk-signature"] || "";
  const receivedSig = signature.replace("sha256=", "");

  if (WEBHOOK_SECRET) {
    const expectedSig = await computeHmac(WEBHOOK_SECRET, rawBody);
    if (expectedSig !== receivedSig) {
      console.error("[libredesk-webhook] Invalid signature", { received: receivedSig, expected: expectedSig });
      return { status: 401, body: "Invalid signature" };
    }
  }

  let event: Record<string, unknown>;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return { status: 400, body: "Invalid JSON" };
  }

  const action = mapLibredeskEvent(event as any);
  console.log(`[libredesk-webhook] ${event.event} → ${action.type}`, action.payload);

  try {
    switch (action.type) {
      case "create_task": {
        const { projectId, title, description, status, priority } = action.payload as any;
        await createTask(projectId, { title, description, status, priority });
        break;
      }
      case "update_task_status": {
        const { taskId, status } = action.payload as any;
        await updateTaskStatus(taskId, status);
        break;
      }
      case "update_task_priority": {
        const { taskId, priority } = action.payload as any;
        await updateTaskPriority(taskId, priority);
        break;
      }
      case "update_task_title": {
        const { taskId, title } = action.payload as any;
        await updateTaskTitle(taskId, title);
        break;
      }
      case "add_comment": {
        const { taskId, content } = action.payload as any;
        await addComment(taskId, { content });
        break;
      }
      case "ignore":
        break;
    }
  } catch (err) {
    console.error("[libredesk-webhook] Error:", err);
    return { status: 500, body: "Internal error" };
  }

  return { status: 200, body: "OK" };
}
