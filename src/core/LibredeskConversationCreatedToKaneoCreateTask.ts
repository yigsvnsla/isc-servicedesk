import {
  KANEO_TASK_STATUS,
  KANEO_TASK_STATUS_VALUE,
} from "./../enums/kaneo.enum";
import {
  LIBREDESK_PRIORITY,
  LIBREDESK_PRIORITY_VALUE,
  LIBREDESK_STATUS,
  LIBREDESK_STATUS_VALUE,
} from "./../enums/libredesk.enum";
import {
  KANEO_TASK_PRIORITY,
  KANEO_TASK_PRIORITY_VALUE,
} from "../enums/kaneo.enum";
import {
  KaneoCreateTask,
  KaneoTaskPriority,
  KaneoTaskStatus,
} from "../schemas/kaneo.schema";
import {
  LibredeskConversationPriority,
  LibredeskConversationStatus,
  LibredeskConversationCreatedPayload,
} from "../schemas/libredesk.schema";

function mapPriority(
  value: LibredeskConversationPriority | null,
): KaneoTaskPriority {
  console.log(`[${"this.constructor.name"}](mapPriority) PRIORIDAD : ${value}`);

  if (value) {
    return {
      [LIBREDESK_PRIORITY_VALUE[LIBREDESK_PRIORITY.LOW]]:
        KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.LOW],
      [LIBREDESK_PRIORITY_VALUE[LIBREDESK_PRIORITY.MEDIUM]]:
        KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.MEDIUM],
      [LIBREDESK_PRIORITY_VALUE[LIBREDESK_PRIORITY.HIGH]]:
        KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.HIGH],
    }[value];
  }

  console.info(
    `[${"this.constructor.name"}](mapPriority) ESTABLECIENDO PRIORIDAD POR DEFECTO: ${KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.LOW]}`,
  );
  return KANEO_TASK_PRIORITY_VALUE[KANEO_TASK_PRIORITY.LOW];
}

function mapStatus(value: LibredeskConversationStatus): KaneoTaskStatus {
  return {
    [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.OPEN]]:
      KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_TODO],
    [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.SNOOZED]]:
      KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_REVIEW],
    [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.RESOLVED]]:
      KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_PROGRESS], // <<--- TEST, hay que quitarlo o cambiarlo luego
    [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.CLOSE]]:
      KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.DONE],
  }[value];
}

export class LibredeskConversationCreatedToKaneoCreateTask implements KaneoCreateTask {
  readonly title: string;
  readonly description: string;
  readonly status: KaneoTaskStatus;
  readonly startDate: string;
  readonly dueDate: string;
  readonly userId: string;
  readonly priority: KaneoTaskPriority;
  readonly assigneeId: string;

  constructor(conversation: LibredeskConversationCreatedPayload) {
    this.title = conversation.subject ?? "Nuevo ticket de soporte";
    this.description = `Conversación #${conversation.reference_number ?? ""} de ${conversation.contact?.email ?? "desconocido"}`;
    this.status = mapStatus(conversation.status);
    this.startDate = conversation.created_at.toISOString?.() ?? "";
    this.dueDate = "";
    this.userId = "";
    this.priority = mapPriority(conversation.priority);
    this.assigneeId = conversation.assigned_user_id ?? "";
  }
}
