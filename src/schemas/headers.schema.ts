import { t } from "elysia";

export const HeadersSchema = t.Object(
  {
    "user-agent": t.String(),
    "content-type": t.String(),
    "x-libredesk-signature": t.String(),
  },
  { additionalProperties: true },
);

export type HeadersSchema = (typeof HeadersSchema)["static"];
