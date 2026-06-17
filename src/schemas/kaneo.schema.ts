import { t } from "elysia";
import {
  KANEO_TASK_PRIORITY,
  KANEO_TASK_PRIORITY_VALUE,
  KANEO_TASK_STATUS,
  KANEO_TASK_STATUS_VALUE,
} from "../enums/kaneo.enum";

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

// TODO: KANEO TASK Y KANEO CREATE TASK PARECE QUE COMPARTEN LA MISMA INTERFAZ PODEMOS UNIFICARLA Y EXTENDERLA MAS ADELANTE 

export const KaneoTask = t.Object({
  title: t.String(),
  description: t.String(),
  status: KaneoTaskStatus,
  startDate: t.String(),
  dueDate: t.String(),
  userId: t.String(),
  priority: KaneoTaskPriority,
  assigneeId: t.Optional(t.String()),
});

export type KaneoTask = (typeof KaneoCreateTask)["static"];

// --- 

// TODO: ALGO COMO ESTA EXTENSION DEL NOMBRE PARA LA GRAMTICA

export const KaneoUpdateStatusTask = t.Pick(KaneoTask,["status"])

export type KaneoUpdateStatusTask = (typeof KaneoUpdateStatusTask)["static"];

export const KaneoHealthChecked = t.Object({
  status: t.String(),
});

export type KaneoHealthChecked = (typeof KaneoHealthChecked)["static"];

export const KaneoCreateTaskParams = t.Object({
  projectId: t.String(),
});



// ---
export const KaneoCreateTask = t.Object({
  title: t.String(),
  description: t.String(),
  status: KaneoTaskStatus,
  startDate: t.String(),
  dueDate: t.String(),
  userId: t.String(),
  priority: KaneoTaskPriority,
  assigneeId: t.Optional(t.String()),
});

export type KaneoCreateTask = (typeof KaneoCreateTask)["static"];
// ---

export const KaneoTaskCreated = t.Object({
  id: t.String(),
  projectId: t.String(),
  position: t.Number(),
  number: t.Number(),
  userId: t.Nullable(t.String()),
  title: t.String(),
  description: t.String(),
  status: KaneoTaskStatus,
  columnId: t.String(),
  priority: KaneoTaskPriority,
  startDate: t.Nullable(t.String({ format: "date-time" })),
  dueDate: t.Nullable(t.String({ format: "date-time" })),
  createdAt: t.String({ format: "date-time" }),
  updatedAt: t.String({ format: "date-time" }),
});

export const KaneoTaskIdParams = t.Object({
  id: t.String(),
});

export const KaneoUpdateTaskBody = t.Object({
  status: t.Optional(t.String()),
  priority: t.Optional(t.String()),
  assigneeId: t.Optional(t.String()),
});

export const KaneoCreateCommentBody = t.Object({
  content: t.String(),
});

export const KaneoCommentCreated = t.Object({
  id: t.String(),
  content: t.String(),
  createdAt: t.String({ format: "date-time" }),
});
