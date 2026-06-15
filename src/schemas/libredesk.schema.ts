import { t, TSchema } from "elysia";
import {
  LIBREDESK_PRIORITY,
  LIBREDESK_PRIORITY_VALUE,
  LIBREDESK_STATUS,
  LIBREDESK_STATUS_VALUE,
} from "../enums/libredesk.enum";

// TODO(tech-debt): Replace t.Union([t.Literal(...)]) with a tEnumFromValues()
// helper once TypeBox t.Enum supports numeric-keyed const objects without TS7053.
export const LibredeskConversationStatus = t.Union([
  t.Literal(LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.OPEN]),
  t.Literal(LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.SNOOZED]),
  t.Literal(LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.CLOSE]),
  t.Literal(LIBREDESK_STATUS_VALUE[LIBREDESK_STATUS.RESOLVED]),
]);

export type LibredeskConversationStatus = (typeof LibredeskConversationStatus)["static"];

export const LibredeskConversationPriority = t.Union([
  t.Literal(LIBREDESK_PRIORITY_VALUE[LIBREDESK_PRIORITY.LOW]),
  t.Literal(LIBREDESK_PRIORITY_VALUE[LIBREDESK_PRIORITY.MEDIUM]),
  t.Literal(LIBREDESK_PRIORITY_VALUE[LIBREDESK_PRIORITY.HIGH]),
]);
export type LibredeskConversationPriority = (typeof LibredeskConversationPriority)["static"];

// ---
export const LibredeskTag = t.Object({}, { additionalProperties: true });
export const LibredeskMetadata = t.Object({}, { additionalProperties: true });
export const LibredeskCustomAttributes = t.Object(
  {},
  { additionalProperties: true },
);

export const LibredeskContactSchema = t.Object({
  id: t.Number(),
  created_at: t
    .Transform(t.String())
    .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
    .Encode((value) => value.toISOString()),
  updated_at: t
    .Transform(t.String())
    .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
    .Encode((value) => value.toISOString()),
  first_name: t.String(),
  last_name: t.String(),
  email: t.String({ format: "email" }),
  type: t.Literal("contact"),
  availability_status: t.Literal("offline"),
  avatar_url: t.Nullable(t.String()),
  phone_number: t.Nullable(t.String()),
  phone_number_country_code: t.Nullable(t.String()),
  country: t.Nullable(t.String()),
  custom_attributes: t.Object({}, { additionalProperties: true }),
  enabled: t.Boolean(),
  last_active_at: t.Nullable(t.String({ format: "date-time" })),
  last_login_at: t.Nullable(t.String({ format: "date-time" })),
  external_user_id: t.Nullable(t.String()),
});

const LibredeskTestPayload = t.Object({
  id: t.Number(),
  name: t.String(),
});

export type LibredeskTestPayload = (typeof LibredeskTestPayload)["static"];

// Conversation created
const LibredeskConversationCreatedPayload = t.Object({
  id: t.Number(),
  created_at: t
    .Transform(t.String())
    .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
    .Encode((value) => value.toISOString()),
  updated_at: t
    .Transform(t.String())
    .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
    .Encode((value) => value.toISOString()),
  uuid: t.String({ format: "uuid" }),
  contact_id: t.Number(),
  inbox_id: t.Number(),
  closed_at: t.Nullable(t.String()),
  resolved_at: t.Nullable(t.String()),
  reference_number: t.Nullable(t.String()),
  priority: t.Nullable(LibredeskConversationPriority),
  priority_id: t.Nullable(t.String()),
  status: LibredeskConversationStatus,
  status_id: t.Number(),
  first_reply_at: t.Nullable(t.String({ format: "date-time" })),
  last_reply_at: t.Nullable(t.String({ format: "date-time" })),
  assigned_user_id: t.Nullable(t.String()),
  assigned_team_id: t.Nullable(t.String()),
  waiting_since: t.Nullable(
    t
      .Transform(t.String())
      .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
      .Encode((value) => value.toISOString()),
  ),
  subject: t.Nullable(t.String()),
  inbox_mail: t.String({ format: "email" }),
  inbox_reply_to: t.Nullable(t.String()),
  inbox_name: t.Nullable(t.String()),
  inbox_channel: t.Literal("email"),
  tags: t.Array(LibredeskTag),
  meta: LibredeskMetadata,
  custom_attributes: LibredeskCustomAttributes,
  last_message_at: t.Nullable(
    t
      .Transform(t.String())
      .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
      .Encode((value) => value.toISOString()),
  ),
  last_message: t.Nullable(t.String()),
  last_message_sender: t.Literal("contact"),
  last_interaction: t.Nullable(t.String()),
  last_interaction_at: t.Nullable(
    t
      .Transform(t.String())
      .Decode((value) => new Date(value.replace(/(T\d{2}):\s*(\d{2}):\s*(\d{2})/, "$1:$2:$3")))
      .Encode((value) => value.toISOString()),
  ),
  last_interaction_sender: t.Literal("contact"),
  contact: LibredeskContactSchema,
  sla_policy_id: t.Nullable(t.String()),
  sla_policy_name: t.Nullable(t.String()),
  applied_sla_id: t.Nullable(t.String()),
  first_response_deadline_at: t.Nullable(t.String({ format: "date-time" })),
  resolution_deadline_at: t.Nullable(t.String({ format: "date-time" })),
  next_response_deadline_at: t.Nullable(t.String({ format: "date-time" })),
  next_response_met_at: t.Nullable(t.String({ format: "date-time" })),
  previous_conversations: t.Nullable(t.String()),
});

export type LibredeskConversationCreatedPayload = (typeof LibredeskConversationCreatedPayload)["static"];

// Conversation status changed
export const LibredeskStatusChangedPayload = t.Object({
  conversation_uuid: t.String(),
  previous_status: t.String(),
  new_status: LibredeskConversationStatus,
  snooze_until: t.String(),
  actor_id: t.Number(),
  conversation: LibredeskConversationCreatedPayload,
});

export type LibredeskStatusChangedPayload = (typeof LibredeskStatusChangedPayload)["static"];

// Conversation assigned
const LibredeskAssignedPayload = t.Object({
  conversation_uuid: t.String(),
  assigned_to: t.Number(),
  actor_id: t.Number(),
  conversation: LibredeskConversationCreatedPayload,
});

export type LibredeskAssignedPayload = (typeof LibredeskAssignedPayload)["static"];

// Message created
const LibredeskMessagePayload = t.Object({
  id: t.Number(),
  created_at: t.String(),
  updated_at: t.String(),
  uuid: t.String(),
  type: t.String(),
  status: t.String(),
  conversation_id: t.Number(),
  content: t.String(),
  text_content: t.String(),
  content_type: t.String(),
  private: t.Boolean(),
  sender_id: t.Number(),
  sender_type: t.Union([t.Literal("contact"), t.Literal("agent")]),
  attachments: t.Array(t.Object({}, { additionalProperties: true })),
});

export type LibredeskMessagePayload = (typeof LibredeskMessagePayload)["static"];

export const LibredeskWebhookSchema = <T extends TSchema>(payload: T) =>
  t.Object({
    event: t.String(),
    payload,
    timestamp: t.String(),
  });

export const GenericLibredeskWebhookSchema = LibredeskWebhookSchema(t.Any());

export type GenericLibredeskWebhookSchema = (typeof GenericLibredeskWebhookSchema)["static"];

export type LibredeskWebhook<T = unknown> = {
  event: string;
  payload: T;
  timestamp: string;
};
