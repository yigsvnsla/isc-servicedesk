import { HttpException, ServiceUnavailableException } from "elysia-http-exception";
import { Result } from "../../core/Result";
import { LibredeskWebhookStrategy } from "../../interfaces/LibredeskWebhookStrategy.interface";
import {  LibredeskConversationCreatedPayload, LibredeskWebhook } from "../../schemas/libredesk.schema";
import { $kaneoClient } from "../../clients/kaneo.client";
import { LibredeskConversationCreatedToKaneoCreateTask } from "../../core/LibredeskConversationCreatedToKaneoCreateTask";

export class ConversationCreatedStrategy implements LibredeskWebhookStrategy<LibredeskConversationCreatedPayload, undefined> {

  public async execute({payload}: LibredeskWebhook<LibredeskConversationCreatedPayload>): Promise<Result<undefined, HttpException>> {
    
    const createTaskRequest = new LibredeskConversationCreatedToKaneoCreateTask(payload);

    const { data, error } = await $kaneoClient("@post/task/:projectId", {
      headers: {
        authorization: "Bearer zeznbIZkjkGGMZfFUEDZnuUUslEqYsoztvHdzYZWqunLxWzNWUOdgwHrZGXatmvg",
      },
      params: {
        projectId: "kjy8cf95gwctuqmkpm5cj7m7",
      },
      body: { ...createTaskRequest },
    });

    if (error) return Result.failure(new ServiceUnavailableException());

    console.log(
      Bun.inspect( 
        { payload, createTaskRequest },
        {
          depth: Infinity, // ◄ Evita que corte en [Object]
          colors: true, // ◄ Mantiene los colores bonitos en la terminal
        },
      ),
    );

    console.log(
      Bun.inspect(
        { data, error },
        {
          depth: Infinity, // ◄ Evita que corte en [Object]
          colors: true, // ◄ Mantiene los colores bonitos en la terminal
        },
      ),
    );

    return Result.success(undefined);
  }
}
