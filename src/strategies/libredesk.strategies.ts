import { LIBREDESK_EVENTS, LIBREDESK_EVENTS_TAGS } from "../enums/libredesk.enum";
import { LibredeskWebhook } from "../core/LibredeskWebhook";
import { WebhookTestStrategy } from "./libredesk/test.strategy";
import { ConversationCreatedStrategy } from "./libredesk/create-conversation.strategy";
import { ConversationStatusChangedStrategy } from "./libredesk/status-changed.strategy";
import { MessageCreatedStrategy } from "./libredesk/message-created.strategy";
import { ConversationAssignedStrategy } from "./libredesk/assigned.strategy";
import { RedisRepository } from "../repositories/redis.repository";

const redisRepository = RedisRepository.build()

export const LibredeskStrategyRegistry = new Map<string, LibredeskWebhook<any, any>>([
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.TEST],
    LibredeskWebhook.build(new WebhookTestStrategy()),
  ],
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.CONVERSATION_CREATED],
    LibredeskWebhook.build(new ConversationCreatedStrategy(redisRepository)),
  ],
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.CONVERSATION_STATUS_CHANGED],
    LibredeskWebhook.build(new ConversationStatusChangedStrategy(redisRepository)),
  ],
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.MESSAGE_CREATED],
    LibredeskWebhook.build(new MessageCreatedStrategy(redisRepository)),
  ],
  [
    LIBREDESK_EVENTS_TAGS[LIBREDESK_EVENTS.CONVERSATION_ASSIGNED],
    LibredeskWebhook.build(new ConversationAssignedStrategy(redisRepository)),
  ],
]);
