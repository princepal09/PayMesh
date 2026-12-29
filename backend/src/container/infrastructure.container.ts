import logger from "../shared/logger/logger.js";
import prisma from "../lib/prisma.js";

export const coreContainer = {
  logger,
  prisma,
};