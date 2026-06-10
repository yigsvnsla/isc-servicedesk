export const computeHmac = async (
  secret: string,
  payload: string,
): Promise<string> => {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret);
  const payloadData = encoder.encode(payload);

  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign("HMAC", cryptoKey, payloadData);

  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};

export const extractSignatureFromHeaders = async (
  headers: Record<string, string>,
): Promise<string | null> => {
  const sigHeader = headers["x-libredesk-signature"];
  if (!sigHeader) return null;
  return sigHeader.replace("sha256=", "");
};
