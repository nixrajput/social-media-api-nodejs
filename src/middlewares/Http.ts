/**
 * Enable basic express apis middleware
 */

import { json, urlencoded } from "express";
import type { Application } from "express";
import bodyParser from "body-parser";
import helmet from "helmet";
import compression from "compression";
import cors from "cors";
import EnvConfig from "../config/env";
import Logger from "../logger";

class Http {
  public static mount(_express: Application): Application {
    Logger.getInstance().info("App :: Registering HTTP middleware...");

    _express.use(cors());

    _express.use(helmet());

    _express.use(compression());

    _express.use(json({ limit: "100mb" }));

    _express.use(urlencoded({ extended: true, limit: "100mb" }));

    _express.use(bodyParser.json({ limit: "100mb" }));

    _express.use(bodyParser.urlencoded({ extended: true, limit: "100mb" }));

    // Express 5 leaves req.body undefined when no parser matched; controllers destructure it.
    _express.use((req, _res, next) => {
      req.body ??= {};
      next();
    });

    // Without a proxy in front, the client controls X-Forwarded-For, so trust no hop by default.
    _express.set("trust proxy", EnvConfig.getConfig().TRUST_PROXY_HOPS || false);

    return _express;
  }
}

export default Http;
