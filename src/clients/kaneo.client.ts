import { createSchema, createFetch } from "@better-fetch/fetch";
import { StandardSchemaV1 } from "../utils/standardSchema";
import {
  KaneoCreateTask,
  KaneoHealthChecked,
  KaneoTaskCreated,
  KaneoCreateTaskParams,
} from "../schemas/kaneo.schema";
export const $kaneoClient = createFetch({
  baseURL: "http://kaneo:1337/api",
  headers: {},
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
    },
    {
      strict: true,
    },
  ),
});
