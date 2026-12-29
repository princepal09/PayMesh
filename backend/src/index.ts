
import app from "./app.js";
import { env } from "./config/env.config.js";
import { container } from "./container/index.js";

const PORT = Number(env.PORT) || 5000;

const server = app.listen(PORT, () => {
  container.logger.info(
    {
      port: PORT,
      environment: env.NODE_ENV || "development",
    },
    "PayMesh server started successfully",
  );
});

// Graceful shutdown
const shutdown = (signal: string) => {
  container.logger.info(
    { signal },
    "Server shutdown initiated",
  );

  server.close((error) => {
    if (error) {
      container.logger.error(
        { err: error },
        "Error during server shutdown",
      );

      process.exitCode = 1;
      return;
    }

    container.logger.info("PayMesh server stopped");
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
