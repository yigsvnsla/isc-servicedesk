// const KANEO_API_URL = process.env.KANEO_API_URL || "http://kaneo:1337/api";
// const KANEO_API_KEY = process.env.KANEO_API_KEY || "";

// interface KaneoTaskPayload {
//   title: string;
//   description?: string;
//   status?: string;
//   priority?: string;
//   assigneeId?: string;
// }

// interface KaneoCommentPayload {
//   content: string;
// }

// async function kaneoFetch<T>(
//   path: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   const res = await fetch(`${KANEO_API_URL}${path}`, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${KANEO_API_KEY}`,
//       ...options.headers,
//     },
//   });
//   if (!res.ok) {
//     const body = await res.text();
//     throw new Error(`Kaneo API ${res.status}: ${body}`);
//   }
//   return res.json();
// }

// export async function createTask(
//   projectId: string,
//   data: KaneoTaskPayload
// ): Promise<{ id: string }> {
//   return kaneoFetch(`/task/tasks/${projectId}`, {
//     method: "POST",
//     body: JSON.stringify(data),
//   });
// }

// export async function updateTaskStatus(
//   taskId: string,
//   status: string
// ): Promise<void> {
//   await kaneoFetch(`/task/tasks/${taskId}`, {
//     method: "PATCH",
//     body: JSON.stringify({ status }),
//   });
// }

// export async function updateTaskPriority(
//   taskId: string,
//   priority: string
// ): Promise<void> {
//   await kaneoFetch(`/task/tasks/${taskId}`, {
//     method: "PATCH",
//     body: JSON.stringify({ priority }),
//   });
// }

// export async function updateTaskTitle(
//   taskId: string,
//   title: string
// ): Promise<void> {
//   await kaneoFetch(`/task/tasks/${taskId}`, {
//     method: "PATCH",
//     body: JSON.stringify({ title }),
//   });
// }

// export async function addComment(
//   taskId: string,
//   data: KaneoCommentPayload
// ): Promise<void> {
//   await kaneoFetch(`/task/${taskId}/comments`, {
//     method: "POST",
//     body: JSON.stringify(data),
//   });
// }
