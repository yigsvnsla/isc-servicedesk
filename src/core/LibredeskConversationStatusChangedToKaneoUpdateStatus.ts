import { KaneoUpdateStatusTask } from './../schemas/kaneo.schema';
import { KaneoTaskStatus } from "../schemas/kaneo.schema";
import { LibredeskConversationStatus, LibredeskStatusChangedPayload } from "../schemas/libredesk.schema";
import {
  KANEO_TASK_STATUS,
  KANEO_TASK_STATUS_VALUE,
} from "./../enums/kaneo.enum";
import {
  LIBREDESK_STATUS,
  LIBREDESK_STATUS_VALUE,
} from "./../enums/libredesk.enum";


export class LibredeskConversationStatusChangedToKaneoUpdateStatus implements KaneoUpdateStatusTask{

  readonly status: KaneoTaskStatus;

  constructor(conversation: LibredeskStatusChangedPayload)  {
    this.status = this.mapStatus(conversation.new_status);
  }
  
  private mapStatus(value: LibredeskConversationStatus): KaneoTaskStatus {
    return {
      [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.OPEN]]: KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_TODO],
      [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.SNOOZED]]: KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_REVIEW],
      [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.RESOLVED]]: KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.IN_PROGRESS], //  TODO: <<---TEST, hay que quitarlo o cambiarlo luego
      [LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.CLOSE]]: KANEO_TASK_STATUS_VALUE[KANEO_TASK_STATUS.DONE],
    }[value];
  }
}