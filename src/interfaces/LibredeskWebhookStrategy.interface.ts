import { Result } from "../core/Result";
import { WebhookPayload } from "../schemas/libredesk.schema";
import { HttpException } from "elysia-http-exception";

export interface LibredeskWebhookStrategy<P = unknown, T = unknown> {
  execute: (payload: WebhookPayload<P>) => Promise<Result<T, HttpException>>;
}