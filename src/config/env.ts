import type { Application } from "express";
import type { IEnvConfig } from "../interfaces/core/config";
import Logger from "../logger";

class EnvConfig {
  // Loading process.env as IEnvConfig interface

  public static getConfig(): IEnvConfig {
    const config = {
      PORT: parseInt(process.env["PORT"] as string, 10) || 4000,
      NODE_ENV: process.env.NODE_ENV,
      SERVER_MAINTENANCE: process.env["SERVER_MAINTENANCE"] === "true",

      MONGO_URI: process.env["MONGO_URI"],
      DB_NAME: process.env["DB_NAME"],

      API_PREFIX: process.env["API_PREFIX"] || "api/v1",

      TRUST_PROXY_HOPS: Number(process.env["TRUST_PROXY_HOPS"] || 0),
      CORS_ENABLED: process.env["CORS_ENABLED"] === "true",
      LOG_DAYS: process.env["LOG_DAYS"] || 10,

      JWT_SECRET: process.env["JWT_SECRET"],
      JWT_EXPIRES_IN: process.env["JWT_EXPIRES_IN"],

      SENDGRID_API_KEY: process.env["SENDGRID_API_KEY"],
      SMTP_FROM: process.env["SMTP_FROM"],

      CLOUDINARY_CLOUD_NAME: process.env["CLOUDINARY_CLOUD_NAME"],
      CLOUDINARY_API_KEY: process.env["CLOUDINARY_API_KEY"],
      CLOUDINARY_API_SECRET: process.env["CLOUDINARY_API_SECRET"],
    };

    for (const [key, value] of Object.entries(config)) {
      if (value === undefined) {
        throw new Error(`Missing key ${key} in Environmental variables`);
      }
    }

    if (!Number.isInteger(config.TRUST_PROXY_HOPS) || config.TRUST_PROXY_HOPS < 0) {
      throw new Error("TRUST_PROXY_HOPS must be a whole number of 0 or more");
    }

    return config as IEnvConfig;
  }

  /**
   * Injects your config to the app's locals
   */
  public static init(_express: Application): Application {
    _express.locals["app"] = this.getConfig();

    Logger.getInstance().info("Env Config :: Loaded");
    return _express;
  }
}

export default EnvConfig;
