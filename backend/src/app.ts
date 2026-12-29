
import express from "express";
import { coreContainer, middlewareContainer } from "./container/index.js";

const app = express();

// HTTP logging
app.use(middlewareContainer.httpLogger);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  coreContainer.logger.info("Health check requested");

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

app.use(middlewareContainer.errorHandler);


export default app;
