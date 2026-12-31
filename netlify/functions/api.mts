import type { Config, Context } from "@netlify/functions";
import express from "express";
import serverlessHttp from "serverless-http";
import { createServer } from "http";
import compression from "compression";
import { registerRoutes } from "../../server/routes";

const app = express();

app.use(compression());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: false }));

const httpServer = createServer(app);
const initPromise = registerRoutes(httpServer, app);

const serverlessHandler = serverlessHttp(app);

async function requestToEvent(request: Request) {
  const url = new URL(request.url);
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const queryStringParameters: Record<string, string> = {};
  url.searchParams.forEach((value, key) => {
    queryStringParameters[key] = value;
  });

  let body: string | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    body = await request.text();
  }

  const rawPath = url.pathname.startsWith("/api") ? url.pathname : `/api${url.pathname}`;

  return {
    version: "2.0",
    routeKey: "$default",
    rawPath,
    rawQueryString: url.search.slice(1),
    headers,
    queryStringParameters,
    requestContext: {
      http: {
        method: request.method,
        path: rawPath,
        protocol: "HTTP/1.1",
        sourceIp: "127.0.0.1",
        userAgent: headers["user-agent"] ?? "",
      },
    },
    body,
    isBase64Encoded: false,
  };
}

function resultToResponse(result: { statusCode?: number; headers?: Record<string, string>; body?: string }) {
  const status = result.statusCode ?? 200;
  const headers = new Headers();
  if (result.headers) {
    for (const [key, value] of Object.entries(result.headers)) {
      if (value !== undefined) headers.set(key, String(value));
    }
  }
  return new Response(result.body ?? "", { status, headers });
}

export default async (request: Request, context: Context) => {
  await initPromise;
  const event = await requestToEvent(request);
  const result = await serverlessHandler(event, context as Parameters<typeof serverlessHandler>[1]);
  return resultToResponse(result as { statusCode?: number; headers?: Record<string, string>; body?: string });
};

export const config: Config = {
  path: "/api/*",
};