import { Elysia } from "elysia";
import { handleLibredeskWebhook } from "./webhooks/libredesk";
import { handleKaneoWebhook } from "./webhooks/kaneo";

const app = new Elysia()
  .get("/", () => "ISC ServiceDesk Integration Bridge")
  .get("/health", () => ({ status: "ok", timestamp: new Date().toISOString() }))
  .post(
    "/webhooks/libredesk",
    async ({ body, request }) => {
      const rawBody = JSON.stringify(body);
      const headers: Record<string, string | null> = {};
      for (const [key, value] of request.headers.entries()) {
        headers[key.toLowerCase()] = value;
      }
      const result = await handleLibredeskWebhook({ rawBody, headers });
      return new Response(result.body, { status: result.status });
    }
  )
  .post(
    "/webhooks/kaneo",
    async ({ body, request }) => {
      const rawBody = JSON.stringify(body);
      const headers: Record<string, string | null> = {};
      for (const [key, value] of request.headers.entries()) {
        headers[key.toLowerCase()] = value;
      }
      const result = await handleKaneoWebhook({ rawBody, headers });
      return new Response(result.body, { status: result.status });
    }
  )
  .listen(3000);

console.log(`ISC Bridge running at ${app.server?.hostname}:${app.server?.port}`);
