import express from "express";
import serverlessHttp from "serverless-http";
import { createServer } from "http";
import compression from "compression";
import { registerRoutes } from "../../server/routes";

const app = express();

app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const httpServer = createServer(app);

// Initialise routes once on cold start. Subsequent invocations await the
// already-resolved promise so there is no overhead after the first request.
const initPromise = registerRoutes(httpServer, app);

const serverlessHandler = serverlessHttp(app);

export const handler = async (event: any, context: any) => {
  await initPromise;

  // The Netlify redirect sends /api/users as /.netlify/functions/api/users,
  // so event.path arrives as /users (splat only). We restore the /api prefix
  // so Express can match its registered routes.
  const rawPath = event.path.startsWith("/") ? event.path : "/" + event.path;
  const restoredEvent = {
    ...event,
    path: rawPath.startsWith("/api") ? rawPath : "/api" + rawPath,
  };

  return serverlessHandler(restoredEvent, context);
};
