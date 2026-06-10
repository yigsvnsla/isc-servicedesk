import { t } from "elysia";

export const envSchema = {
  KANEO_API_KEY: t.String({
    minLength: 5,
    error: "KANEO_API_KEY is required for a service!",
  }),

  LIBREDESK_WEBHOOK_SECRET: t.String({
    minLength: 5,
    error: "LIBREDESK_WEBHOOK_SECRET is required for a service!",
  }),
};

export type EnvSchema = {
  [K in keyof typeof envSchema]: string;
};
