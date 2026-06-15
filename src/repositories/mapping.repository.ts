// import { Cache } from "../cache/cache.interface";
// import { getCache } from "../cache/instance";

// export class MappingRepository {
//   constructor(private cache: Cache = getCache()) {}

//   async findTaskId(conversationUuid: string): Promise<string | undefined> {
//     return this.cache.get<string>(`uuid:${conversationUuid}`);
//   }

//   async findTaskIdByConversationId(
//     conversationId: number,
//   ): Promise<string | undefined> {
//     return this.cache.get<string>(`id:${conversationId}`);
//   }

//   async save(conversationUuid: string, taskId: string): Promise<void> {
//     await this.cache.set(`uuid:${conversationUuid}`, taskId);
//   }

//   async saveByConversationId(
//     conversationId: number,
//     taskId: string,
//   ): Promise<void> {
//     await this.cache.set(`id:${conversationId}`, taskId);
//   }
// }
