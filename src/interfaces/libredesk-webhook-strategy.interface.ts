import { Result } from "../core/Result";
import { LibredeskWebhook } from "../schemas/libredesk.schema";
import { HttpException } from "elysia-http-exception";

export interface LibredeskWebhookStrategy<P = unknown, T = unknown> {
  execute: (payload: LibredeskWebhook<P>) => Promise<Result<T, HttpException>>;
}