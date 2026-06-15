import { HttpException } from "elysia-http-exception";
import { LibredeskWebhookStrategy } from "../interfaces/libredesk-webhook-strategy.interface";
import { LibredeskWebhook as WebHook } from "../schemas/libredesk.schema";
import { Result } from "./Result";

export class LibredeskWebhook<P = unknown, T = unknown> {
  private _strategy: LibredeskWebhookStrategy<P, T>;

  constructor(strategy: LibredeskWebhookStrategy<P, T>) {
    this._strategy = strategy;
  }

  public set strategy(strategy: LibredeskWebhookStrategy<P, T>) {
    this._strategy = strategy;
  }

  static build<P, T>(strategy: LibredeskWebhookStrategy<P, T>): LibredeskWebhook<P, T> {
    return new LibredeskWebhook(strategy);
  }

  public async handle(payload: WebHook<P>): Promise<Result<T, HttpException>> {
    return this._strategy.execute(payload);
  }
}
