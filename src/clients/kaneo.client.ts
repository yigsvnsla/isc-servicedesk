import { createSchema, createFetch } from "@better-fetch/fetch";
import { StandardSchemaV1 } from "../utils/standardSchema";
import {
  KaneoCreateTask,
  KaneoHealthChecked,
  KaneoTaskCreated,
  KaneoCreateTaskParams,
  KaneoTaskIdParams,
  KaneoUpdateTaskBody,
  KaneoCreateCommentBody,
  KaneoCommentCreated,
} from "../schemas/kaneo.schema";

export const $kaneoClient = createFetch({
  baseURL: `${Bun.env.APP_KANEO_API_URL}/api`,
  headers: {
    authorization:`Bearer ${Bun.env.APP_KANEO_API_KEY}`,
  },
  schema: createSchema(
    {
      "@get/health": {
        output: StandardSchemaV1(KaneoHealthChecked),
      },
      "@post/task/:projectId": {
        params: StandardSchemaV1(KaneoCreateTaskParams),
        input: StandardSchemaV1(KaneoCreateTask),
        output: StandardSchemaV1(KaneoTaskCreated),
      },
      "@put/task/:id": {
        params: StandardSchemaV1(KaneoTaskIdParams),
        input: StandardSchemaV1(KaneoUpdateTaskBody),
        output: StandardSchemaV1(KaneoTaskCreated),
      },
      "@post/task/:id/comments": {
        params: StandardSchemaV1(KaneoTaskIdParams),
        input: StandardSchemaV1(KaneoCreateCommentBody),
        output: StandardSchemaV1(KaneoCommentCreated),
      },
    },
    {
      strict: true,
    },
  ),
});
