import { Elysia } from "elysia";
import { handleLibredeskWebhook } from "./webhooks/libredesk";
// import { handleKaneoWebhook } from "./webhooks/kaneo";
import { env } from "@yolk-oss/elysia-env";
import { httpExceptionPlugin } from "elysia-http-exception";
import { envSchema } from "./schemas/env.schema";
import { HeadersSchema } from "./schemas/headers.schema";
import { GenericLibredeskWebhookSchema } from "./schemas/libredesk.schema";
import { openapi } from "@elysia/openapi";
import { healthcheckPlugin } from "elysia-healthcheck";

new Elysia()
  .onError(({ error, code }) => {
    if (code === "VALIDATION") {
      console.log(error.message);
      return error.all
        ? error.all.map((e: { message: string }) => e.message)
        : error.message;
    }
  })
  .use(openapi())
  .use(env(envSchema, { prefix: "APP_" }))
  .use(httpExceptionPlugin())
  .use(
    healthcheckPlugin({
      prefix: "/health",
      paths: {
        liveness: "/liveness",
        readiness: "/readiness",
      },
    }),
  )
  .post(
    "/webhooks/libredesk",
    async ({ headers, env, body }) =>
      handleLibredeskWebhook({ headers, env, body }),
    {
      headers: HeadersSchema,
      body: GenericLibredeskWebhookSchema,
    },
  )

  // .post(
  //   "/webhooks/kaneo",
  //   async ({ body, request }) => {
  //     const rawBody = JSON.stringify(body);

  //     console.log("[kaneo-webhook] Received webhook", { rawBody });

  //     const headers: Record<string, string | null> = {};
  //     for (const [key, value] of request.headers.entries()) {
  //       headers[key.toLowerCase()] = value;
  //     }
  //     const result = await handleKaneoWebhook({ rawBody, headers });
  //     return new Response(result.body, { status: result.status });
  //   },
  //   {
  //     headers: HeadersSchema,
  //     body: t.Object({
  //       event: t.String(),
  //       payload: t.Unknown(),
  //       timestamp: t.String(),
  //     }),
  //   },
  // )
  .listen(3000, ({ port, hostname }) => {
    console.log(`ISC Bridge running at ${hostname}:${port}`);
  });
