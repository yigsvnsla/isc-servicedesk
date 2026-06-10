import { Result } from "../../core/Result";
import { LibredeskWebhookStrategy } from "../../interfaces/LibredeskWebhookStrategy.interface";
import { LibredeskTestPayload, LibredeskWebhook } from "../../schemas/libredesk.schema";
import { $kaneoClient } from "../../clients/kaneo.client";
import { ServiceUnavailableException, HttpException } from "elysia-http-exception";
import { KaneoHealthChecked } from "../../schemas/kaneo.schema";

export class WebhookTestStrategy implements LibredeskWebhookStrategy<LibredeskTestPayload, KaneoHealthChecked> {

  public async execute(_payload: LibredeskWebhook<LibredeskTestPayload>): Promise<Result<KaneoHealthChecked, HttpException>> {
    
    const { data, error } = await $kaneoClient("@get/health", {
      headers: {
        authorization:
          "Bearer zeznbIZkjkGGMZfFUEDZnuUUslEqYsoztvHdzYZWqunLxWzNWUOdgwHrZGXatmvg",
      },
    });

    if (error) return Result.failure(new ServiceUnavailableException());

    return Result.success(data);
  }
}
