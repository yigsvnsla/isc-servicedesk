const KANEO_PROJECT_ID = process.env.KANEO_PROJECT_ID || "";

// interface LibredeskWebhookPayload {
//   event: string;
//   timestamp: string;
//   payload: Record<string, unknown>;
// }

// interface KaneoWebhookPayload {
//   event: string;
//   timestamp: string;
//   project: { id: string; name: string; workspaceId: string };
//   task: {
//     id: string;
//     number: string;
//     title: string;
//     status: string;
//     priority: string;
//     url: string;
//   };
//   actor: { id: string | null; name: string | null };
//   data: Record<string, unknown>;
// }

function statusFromLibredesk(libredeskStatus: string): string {
  const map: Record<string, string> = {
    Open: "todo",
    Pending: "in_progress",
    Resolved: "done",
    Closed: "done",
    Spam: "cancelled",
  };
  return map[libredeskStatus] || "todo";
}

function statusFromKaneo(kaneoStatus: string): string {
  const map: Record<string, string> = {
    todo: "Open",
    "in_progress": "Pending",
    done: "Resolved",
    cancelled: "Closed",
  };
  return map[kaneoStatus] || "Open";
}

function priorityFromLibredesk(libredeskPriority: string): string {
  const map: Record<string, string> = {
    Low: "low",
    Medium: "medium",
    High: "high",
    Urgent: "urgent",
  };
  return map[libredeskPriority] || "medium";
}

function priorityFromKaneo(kaneoPriority: string): string {
  const map: Record<string, string> = {
    low: "Low",
    medium: "Medium",
    high: "High",
    urgent: "Urgent",
  };
  return map[kaneoPriority] || "Medium";
}

export interface MappedAction {
  type:
    | "create_task"
    | "update_task_status"
    | "update_task_priority"
    | "update_task_title"
    | "add_comment"
    | "create_conversation"
    | "update_conversation_status"
    | "update_conversation_priority"
    | "send_message"
    | "ignore";
  payload: Record<string, unknown>;
}

// export function mapLibredeskEvent(
//   webhook: LibredeskWebhookPayload
// ): MappedAction {
//   const event = webhook.event;
//   const p = webhook.payload;

//   switch (event) {
//     case "conversation.created": {
//       return {
//         type: "create_task",
//         payload: {
//           projectId: KANEO_PROJECT_ID,
//           title: (p as any).subject || "Nuevo ticket de soporte",
//           description: `Conversación #${(p as any).reference_number} de ${(p as any).contact?.email || "desconocido"}`,
//           status: statusFromLibredesk((p as any).status || "Open"),
//           priority: priorityFromLibredesk((p as any).priority || "Medium"),
//         },
//       };
//     }

//     case "conversation.status_changed": {
//       return {
//         type: "update_task_status",
//         payload: {
//           taskId: (p as any).conversation_uuid,
//           status: statusFromLibredesk((p as any).new_status || "Open"),
//         },
//       };
//     }

//     case "conversation.assigned": {
//       return {
//         type: "ignore",
//         payload: { note: "Assignment changes not mapped to Kaneo" },
//       };
//     }

//     case "conversation.tags_changed": {
//       return {
//         type: "ignore",
//         payload: { note: "Tag changes not mapped to Kaneo" },
//       };
//     }

//     case "message.created": {
//       const senderType = (p as any).sender_type;
//       if (senderType !== "contact") {
//         return { type: "ignore", payload: { note: "Agent messages ignored" } };
//       }
//       return {
//         type: "add_comment",
//         payload: {
//           taskId: (p as any).conversation_id,
//           content: (p as any).text_content || "(sin contenido)",
//         },
//       };
//     }

//     default:
//       return { type: "ignore", payload: { event } };
//   }
// }

// export function mapKaneoEvent(
//   webhook: KaneoWebhookPayload
// ): MappedAction {
//   const event = webhook.event;
//   const task = webhook.task;

//   switch (event) {
//     case "task.created": {
//       return {
//         type: "create_conversation",
//         payload: {
//           subject: task.title,
//           contact: {
//             email: `tarea-${task.number}@kaneo.local`,
//             first_name: webhook.actor?.name || "Kaneo",
//           },
//           message: {
//             content: `Tarea creada: ${task.title}\n${task.url}`,
//           },
//         },
//       };
//     }

//     case "task.status_changed": {
//       return {
//         type: "update_conversation_status",
//         payload: {
//           uuid: task.id,
//           status: statusFromKaneo(task.status),
//         },
//       };
//     }

//     case "task.priority_changed": {
//       return {
//         type: "update_conversation_priority",
//         payload: {
//           uuid: task.id,
//           priority: priorityFromKaneo(task.priority),
//         },
//       };
//     }

//     case "task.title_changed": {
//       return {
//         type: "ignore",
//         payload: { note: "Title changes not synced to LibreDesk" },
//       };
//     }

//     case "task.comment_created": {
//       return {
//         type: "send_message",
//         payload: {
//           conversationId: task.id,
//           content: (webhook.data as any).comment || "(sin comentario)",
//         },
//       };
//     }

//     default:
//       return { type: "ignore", payload: { event } };
//   }
// }
