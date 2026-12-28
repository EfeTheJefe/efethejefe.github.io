const BUCKET_NAME = "hasatkoprusu-uploads";
const KEY_PREFIX = "kamera/";
const ALLOWED_ORIGIN = "https://hasatkoprusu.com";
const URL_TTL_SECONDS = 300;
const FILE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") {
      if (origin !== ALLOWED_ORIGIN) {
        return new Response(null, { status: 403, headers: { Vary: "Origin" } });
      }
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin),
      });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405, origin);
    }
    if (origin !== ALLOWED_ORIGIN) {
      return jsonResponse({ error: "Origin not allowed" }, 403, origin);
    }
    if (!env.R2_ACCOUNT_ID || !/^[a-f0-9]{32}$/i.test(env.R2_ACCOUNT_ID)) {
      return jsonResponse({ error: "Signer account ID is not configured" }, 500, origin);
    }
    if (!env.R2_ACCESS_KEY_ID || !env.R2_SECRET_ACCESS_KEY) {
      return jsonResponse({ error: "Signer credentials are not configured" }, 500, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "Request body must be valid JSON" }, 400, origin);
    }

    const fileType = body && typeof body.fileType === "string"
      ? body.fileType.toLowerCase()
      : "";
    const extension = FILE_TYPES[fileType];
    if (!extension) {
      return jsonResponse(
        { error: "Only JPEG, PNG, and WebP photos are supported" },
        415,
        origin,
      );
    }

    let publicBase;
    try {
      publicBase = new URL(env.PUBLIC_BASE_URL);
    } catch {
      return jsonResponse({ error: "Public photo URL is not configured" }, 500, origin);
    }
    if (publicBase.protocol !== "https:" || publicBase.search || publicBase.hash) {
      return jsonResponse({ error: "Public photo URL must be an HTTPS base URL" }, 500, origin);
    }

    const objectKey = `${KEY_PREFIX}${crypto.randomUUID()}.${extension}`;
    const host = `${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;

    try {
      const uploadUrl = await createPresignedPutUrl({
        accessKeyId: env.R2_ACCESS_KEY_ID,
        secretAccessKey: env.R2_SECRET_ACCESS_KEY,
        bucket: BUCKET_NAME,
        key: objectKey,
        contentType: fileType,
        host,
      });
      const publicUrl = new URL(
        objectKey,
        env.PUBLIC_BASE_URL.endsWith("/") ? env.PUBLIC_BASE_URL : `${env.PUBLIC_BASE_URL}/`,
      ).href;

      return jsonResponse({ uploadUrl, publicUrl }, 200, origin);
    } catch (error) {
      console.error("Failed to create an R2 upload signature", error);
      return jsonResponse({ error: "Could not create a signed upload URL" }, 500, origin);
    }
  },
};

async function createPresignedPutUrl({
  accessKeyId,
  secretAccessKey,
  bucket,
  key,
  contentType,
  host,
}) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const scope = `${dateStamp}/${region}/s3/aws4_request`;
  const signedHeaders = "content-type;host";
  const uri = `/${awsEncode(bucket)}/${key.split("/").map(awsEncode).join("/")}`;
  const credential = `${accessKeyId}/${scope}`;
  const queryParams = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", credential],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(URL_TTL_SECONDS)],
    ["X-Amz-SignedHeaders", signedHeaders],
  ];
  const canonicalQuery = queryParams
    .map(([name, value]) => `${awsEncode(name)}=${awsEncode(value)}`)
    .sort()
    .join("&");
  const canonicalHeaders = `content-type:${contentType}\nhost:${host}\n`;
  const canonicalRequest = [
    "PUT",
    uri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    "UNSIGNED-PAYLOAD",
  ].join("\n");
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    await sha256Hex(canonicalRequest),
  ].join("\n");

  const dateKey = await hmac(`AWS4${secretAccessKey}`, dateStamp);
  const regionKey = await hmac(dateKey, region);
  const serviceKey = await hmac(regionKey, "s3");
  const signingKey = await hmac(serviceKey, "aws4_request");
  const signature = toHex(await hmac(signingKey, stringToSign));

  return `https://${host}${uri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

function awsEncode(value) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) =>
    `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

async function sha256Hex(value) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return toHex(new Uint8Array(hash));
}

async function hmac(key, value) {
  const keyBytes = typeof key === "string" ? new TextEncoder().encode(key) : key;
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    cryptoKey,
    new TextEncoder().encode(value),
  );
  return new Uint8Array(signature);
}

function toHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
}

function jsonResponse(data, status, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  if (origin === ALLOWED_ORIGIN) {
    Object.assign(headers, corsHeaders(origin));
  }
  return new Response(JSON.stringify(data), { status, headers });
}
