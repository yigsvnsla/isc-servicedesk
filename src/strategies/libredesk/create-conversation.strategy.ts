import { HttpException, ServiceUnavailableException } from "elysia-http-exception";
import { Result } from "../../core/Result";
import { LibredeskWebhookStrategy } from "../../interfaces/libredesk-webhook-strategy.interface";
import { LibredeskConversationCreatedPayload, LibredeskWebhook } from "../../schemas/libredesk.schema";
import { LibredeskConversationCreatedToKaneoCreateTask } from "../../core/LibredeskConversationCreatedToKaneoCreateTask";
import { KaneoHealthChecked } from "../../schemas/kaneo.schema";
import { $kaneoClient } from "../../clients/kaneo.client";
import { CacheRepository } from "../../interfaces/cache-repository.interface";

// const allowedInboxes = (process.env.APP_KANEO_ALLOWED_INBOXES || "")
//   .split(",")
//   .map((s) => s.trim())
//   .filter(Boolean)
//   .map(Number);

// TODO: SE ESTA USANDO EL KANEO HEALTH CHECKED para probar el response, se debe eliminar luego o cambiar por otro tipo de respuesta

export class ConversationCreatedStrategy implements LibredeskWebhookStrategy<LibredeskConversationCreatedPayload, KaneoHealthChecked> {

  private _cache: CacheRepository 

  constructor(cacheRepository: CacheRepository){
    this._cache = cacheRepository
  }

  // TODO: SE ESTA USANDO EL KANEO HEALTH CHECKED para probar el response, se debe eliminar luego o cambiar por otro tipo de respuesta
  async execute({ payload }: LibredeskWebhook<LibredeskConversationCreatedPayload>): Promise<Result<KaneoHealthChecked, HttpException>> { 
    try {
      // if (allowedInboxes.length > 0 && !allowedInboxes.includes(payload.inbox_id)) {
      //   console.log(
      //     `[conversation-created] Ignoring inbox ${payload.inbox_id} (not in allowed list ${allowedInboxes.join(",")})`,
      //   );
      //   return Result.failure(new ServiceUnavailableException());
      // }

      const {isSuccess: conversationExist} = await this._cache.has(`uuid:${payload.uuid}`);

      if (conversationExist) {
        console.log(`[conversation-created] Conversation ${payload.uuid} already mapped to task ${payload.uuid}, skipping`,);
        return Result.failure(new ServiceUnavailableException());
      }

      const createTaskRequest = new LibredeskConversationCreatedToKaneoCreateTask(payload);

      const { data: task, error } = await $kaneoClient(
        "@post/task/:projectId",
        {
          params: { projectId:`${Bun.env.APP_KANEO_PROJECT_ID}` },
          body: { ...createTaskRequest },
        },
      );

      if (error){
        console.log(`[conversation-created] Error created Task from conversation ${payload.uuid}`);
        return Result.failure(new ServiceUnavailableException());
      }

      const [{isSuccess: taskIsCreated}, {isSuccess:conversationIsCreated}] = await Promise.all([
        await this._cache.set(`uuid:${payload.uuid}`, task.id), // save task
        await this._cache.set(`id:${payload.uuid}`, task.id),  // save conversation
      ]);

      if (!taskIsCreated || !conversationIsCreated){
        console.log(`[conversation-created] Error created Task from conversation in cache ${payload.uuid}`);
        return Result.failure(new ServiceUnavailableException());
      }

      console.log(`[conversation-created] Task ${task.id} created from conversation ${payload.uuid}`);

      return Result.success({status: "OK"});
    } catch {
      return Result.failure(new ServiceUnavailableException());
    }
  }
}
