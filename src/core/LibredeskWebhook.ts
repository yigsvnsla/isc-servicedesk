import { HttpException } from "elysia-http-exception";
import { LibredeskWebhookStrategy } from "../interfaces/LibredeskWebhookStrategy.interface";
import { WebhookPayload } from "../schemas/libredesk.schema";
import { Result } from "./Result";

export class LibredeskWebhook<T = unknown> {
  private _strategy: LibredeskWebhookStrategy<unknown, T>;

  constructor(strategy: LibredeskWebhookStrategy<unknown, T>) {
    this._strategy = strategy;
  }

  public set strategy(strategy: LibredeskWebhookStrategy<unknown, T>) {
    this._strategy = strategy;
  }

  static build<T>(strategy: LibredeskWebhookStrategy<unknown, T>): LibredeskWebhook<T> {
    return new LibredeskWebhook(strategy);
  }
  public async handle(payload: WebhookPayload<unknown>): Promise<Result<T, HttpException>>{
     return this._strategy.execute(payload);
  }
}


