import { t } from "elysia";
import {
  KANEO_TASK_PRIORITY,
  KANEO_TASK_PRIORITY_VALUE,
  KANEO_TASK_STATUS,
  KANEO_TASK_STATUS_VALUE,
} from "../enums/kaneo.enum";

export const KaneoHealthChecked = t.Object({
  status: t.String(),
});

export type KaneoHealthChecked = (typeof KaneoHealthChecked)["static"];

export const KaneoCreateTaskParams = t.Object({
  projectId: t.String(),
});

// TODO(tech-debt): Replace t.Union([t.Literal(...)]) with a tEnumFromValues()
// helper once TypeBox t.Enum supports numeric-keyed const objects without TS7053.
export const KaneoTaskPriority = t.Union([
  t.Literal(KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.NONE]),
  t.Literal(KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.LOW]),
  t.Literal(KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.MEDIUM]),
  t.Literal(KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.HIGH]),
  t.Literal(KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.URGENT]),
]);

export type KaneoTaskPriority = (typeof KaneoTaskPriority)["static"];

export const KaneoTaskStatus = t.Union([
  t.Literal(KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_TODO]),
  t.Literal(KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_PROGRESS]),
  t.Literal(KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_REVIEW]),
  t.Literal(KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.DONE]),
]);

export type KaneoTaskStatus = (typeof KaneoTaskStatus)["static"];

// ---
export const KaneoCreateTask = t.Object({
  title: t.String(),
  description: t.String(),
  status: KaneoTaskStatus,
  startDate: t.String(),
  dueDate: t.String(),
  userId: t.String(),
  priority: KaneoTaskPriority,
});

export type KaneoCreateTask = (typeof KaneoCreateTask)["static"];
// ---

export const KaneoTaskCreated = t.Object({
  id: t.String(),
  projectId: t.String(),
  position: t.Number(),
  number: t.Number(),
  userId: t.String(),
  title: t.String(),
  description: t.String(),
  status: KaneoTaskStatus,
  createdAt: t.String({ format: "date-time" }),
  startDate: t.String({ format: "date-time" }),
  dueDate: t.String({ format: "date-time" }),
});
