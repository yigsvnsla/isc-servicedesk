import { LibredeskStrategyRegistry } from "../strategies/libredesk.strategies";
import { EnvSchema } from "../schemas/env.schema";
import { HeadersSchema } from "../schemas/headers.schema";
import { LibredeskWebhook } from "../schemas/libredesk.schema";
import {
  computeHmac,
  extractSignatureFromHeaders,
} from "../utils/libredesk.utils";

export interface HandleLibredeskWebhookResponse {
  status: number;
  body: string;
}

export interface HandleLibredeskWebhookParams<T> {
  env: EnvSchema;
  headers: HeadersSchema;
  body: LibredeskWebhook<T>;
}

type HandleLibredeskWebhook = (params: HandleLibredeskWebhookParams<unknown>) => Promise<HandleLibredeskWebhookResponse>;

export const handleLibredeskWebhook: HandleLibredeskWebhook = async ({headers, env, body}) => {
  console.log("[libredesk-webhook] Verifying webhook signature...");

  const rawBody = JSON.stringify(body);
  const secret = env.LIBREDESK_WEBHOOK_SECRET;

  const [expectedSig, receivedSig] = await Promise.all([
    computeHmac(secret, rawBody),
    extractSignatureFromHeaders(headers),
  ]);

  if (expectedSig !== receivedSig) {
    console.error("[libredesk-webhook] Invalid signature", {
      received: receivedSig,
      expected: expectedSig,
    });
    return { status: 401, body: "Invalid signature" };
  }

  console.log("[libredesk-webhook] Valid webhook signature...");

  const strategy = LibredeskStrategyRegistry.get(body.event);

  if (!strategy) {
    console.error("[libredesk-webhook] No strategy found for event", {
      event: body.event,
    });
    return { status: 400, body: "Invalid event" };
  }

  const result = await strategy.handle(body);

  if (result.isSuccess) return { status: 200, body: "OK" };

  console.log(result.error);

  return { status: 400, body: "error dispatch event" };
};
