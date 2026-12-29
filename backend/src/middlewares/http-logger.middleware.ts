
import { pinoHttp } from "pino-http";
import type pino from "pino";

export const createHttpLogger = (logger: pino.Logger) => {
  return pinoHttp({
    logger,

    customLogLevel(_req, res, err) {
      if (err || res.statusCode >= 500) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },

    serializers: {
      req(req) {
        return {
          method: req.method,
          url: req.url,
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  });
};
