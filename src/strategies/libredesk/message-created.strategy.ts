import { HttpException, ServiceUnavailableException } from "elysia-http-exception";
import { Result } from "../../core/Result";
import { LibredeskWebhookStrategy } from "../../interfaces/libredesk-webhook-strategy.interface";
import { LibredeskMessagePayload, LibredeskWebhook } from "../../schemas/libredesk.schema";
import { $kaneoClient } from "../../clients/kaneo.client";
import { CacheRepository } from "../../interfaces/cache-repository.interface";
import { KaneoHealthChecked } from "../../schemas/kaneo.schema";

export class MessageCreatedStrategy implements LibredeskWebhookStrategy<LibredeskMessagePayload, KaneoHealthChecked>{
  
  private _cache: CacheRepository;

  constructor(cacheRepository: CacheRepository) {
    this._cache = cacheRepository;
  }

  public async execute({payload}: LibredeskWebhook<LibredeskMessagePayload>): Promise<Result<KaneoHealthChecked, HttpException>> {
    try {
      if (payload.sender_type !== "contact") {
        console.log(`[message-created] Ignoring agent message ${payload.uuid}`);
        return Result.failure(new ServiceUnavailableException());
      }

      const cached = await this._cache.get<string>(`id:${payload.conversation_id}`);

      if (cached.isFailure) {
        console.warn(`[message-created] No task mapping for conversation ${payload.conversation_id}`);
        return Result.failure(new ServiceUnavailableException());
      }

      const taskId = cached.value;

      const { error } = await $kaneoClient("@post/task/:id/comments", {
        params: { id: taskId },
        body: { content: payload.text_content },
      });

      if (error) {
        console.log(`[message-created] Error adding comment to task ${taskId}`);
        return Result.failure(new ServiceUnavailableException());
      }

      console.log(`[message-created] Comment added to task ${taskId}`);

      return Result.success({status: "OK"});
    } catch {
      return Result.failure(new ServiceUnavailableException());
    }
  }
}
