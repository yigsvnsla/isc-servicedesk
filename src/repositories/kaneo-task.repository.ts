// import {
//   KaneoCreateTask,
//   KaneoTaskCreated,
//   KaneoUpdateTaskBody,
//   KaneoCreateCommentBody,
//   KaneoCommentCreated,
// } from "../schemas/kaneo.schema";
// import { $kaneoClient } from "../clients/kaneo.client";

// export class KaneoTaskRepository {
//   async create(
//     projectId: string,
//     data: KaneoCreateTask,
//   ): Promise<KaneoTaskCreated> {
//     const { data: task, error } = await $kaneoClient(
//       "@post/task/:projectId",
//       {
//         params: { projectId },
//         body: { ...data },
//       },
//     );
//     if (error) throw error;
//     return task!;
//   }

//   async update(
//     id: string,
//     data: KaneoUpdateTaskBody,
//   ): Promise<KaneoTaskCreated> {
//     const { data: task, error } = await $kaneoClient(
//       "@put/task/:id",
//       {
//         params: { id },
//         body: data,
//       },
//     );
//     if (error) throw error;
//     return task!;
//   }

//   async addComment(
//     taskId: string,
//     content: string,
//   ): Promise<KaneoCommentCreated> {
//     const { data: comment, error } = await $kaneoClient(
//       "@post/task/:id/comments",
//       {
//         params: { id: taskId },
//         body: { content },
//       },
//     );
//     if (error) throw error;
//     return comment!;
//   }
// }
