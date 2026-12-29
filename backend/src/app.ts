
import express from "express";
import { container } from "./container/index.js";
import httpLogger from "./middlewares/http-logger.middleware.js";
import errorHandler from "./middlewares/error-handler.middleware.js";

const app = express();

// HTTP logging
app.use(httpLogger);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  container.logger.info("Health check requested");

  res.status(200).json({
    success: true,
    message: "PayMesh API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);


export default app;
