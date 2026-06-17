import {
  HttpException,
  ServiceUnavailableException,
} from "elysia-http-exception";
import { Result } from "../../core/Result";
import { LibredeskWebhookStrategy } from "../../interfaces/libredesk-webhook-strategy.interface";
import {
  LibredeskAssignedPayload,
  LibredeskWebhook,
} from "../../schemas/libredesk.schema";
import { CacheRepository } from "../../interfaces/cache-repository.interface";
import { KaneoHealthChecked } from "../../schemas/kaneo.schema";
import { $kaneoClient } from "../../clients/kaneo.client";

export class ConversationAssignedStrategy implements LibredeskWebhookStrategy<LibredeskAssignedPayload, KaneoHealthChecked>
{
  private _cache: CacheRepository;

  constructor(cacheRepository: CacheRepository) {
    this._cache = cacheRepository;
  }

  async execute({ payload }: LibredeskWebhook<LibredeskAssignedPayload>): Promise<Result<KaneoHealthChecked, HttpException>> {
    try {
      const cached = await this._cache.get<string>(`uuid:${payload.conversation_uuid}`);

      if (cached.isFailure) {
        console.warn(`[assigned] No task mapping for conversation ${payload.conversation_uuid}`);
        return Result.failure(new ServiceUnavailableException());
      }

      const taskId = cached.value;

      const { error } = await $kaneoClient("@put/task/:id", {
        params: { id: taskId },
        body: { assigneeId: payload.assigned_to.toString() },
      });

      if (error) {
        console.log(`[assigned] Error updating task ${taskId}`);
        return Result.failure(new ServiceUnavailableException());
      }

      console.log(`[assigned] Task ${taskId} → assigned to user ${payload.assigned_to}`);

      return Result.success({status: "OK"});
    } catch {
      return Result.failure(new ServiceUnavailableException());
    }
  }
}
