import { HttpException, ServiceUnavailableException } from "elysia-http-exception";
import { Result } from "../../core/Result";
import { LibredeskWebhookStrategy } from "../../interfaces/libredesk-webhook-strategy.interface";
import { LibredeskStatusChangedPayload, LibredeskWebhook } from "../../schemas/libredesk.schema";
import { CacheRepository } from "../../interfaces/cache-repository.interface";
import { $kaneoClient } from "../../clients/kaneo.client";
import { KaneoHealthChecked } from "../../schemas/kaneo.schema";
import { LibredeskConversationStatusChangedToKaneoUpdateStatus } from "../../core/LibredeskConversationStatusChangedToKaneoUpdateStatus";

export class ConversationStatusChangedStrategy implements LibredeskWebhookStrategy<LibredeskStatusChangedPayload, KaneoHealthChecked> {
  private _cache: CacheRepository;

  constructor(cacheRepository: CacheRepository) {
    this._cache = cacheRepository;
  }

  async execute({ payload }: LibredeskWebhook<LibredeskStatusChangedPayload>): Promise<Result<KaneoHealthChecked, HttpException>> {
    try {
      const cached = await this._cache.get<string>(`uuid:${payload.conversation_uuid}`);

      if (cached.isFailure) {
        console.warn(`[status-changed] No task mapping for conversation ${payload.conversation_uuid}`);
        return Result.failure(new ServiceUnavailableException());
      }

      const taskId = cached.value;

      const kaneoStatus = new LibredeskConversationStatusChangedToKaneoUpdateStatus(payload)

      const { error } = await $kaneoClient("@put/task/:id", {
        params: { id: taskId },
        body: { ...kaneoStatus },
      });

      if (error) {
        console.log(`[status-changed] Error updating task ${taskId}`);
        return Result.failure(new ServiceUnavailableException());
      }

      console.log(`[status-changed] Task ${taskId} → status ${kaneoStatus} (${payload.previous_status} → ${payload.new_status})`);

      return Result.success({status: "OK"});

    } catch {
      return Result.failure(new ServiceUnavailableException());
    }
  }
}
