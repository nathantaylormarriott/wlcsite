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
await registerRoutes(httpServer, app);

export const handler = serverlessHttp(app);
