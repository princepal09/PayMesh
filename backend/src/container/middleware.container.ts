import { coreContainer } from "./infrastructure.container.js";

import { createHttpLogger } from "../middlewares/http-logger.middleware.js";
import { createErrorHandler } from "../middlewares/error-handler.middleware.js";

export const middlewareContainer = {
  httpLogger: createHttpLogger(coreContainer.logger),
  errorHandler: createErrorHandler(coreContainer.logger),
};