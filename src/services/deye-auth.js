import axios from "axios";

import config from "../config/env.js";
import tokenManager from "./token-manager.js";
import crypto from "crypto";

const sha256 = (password) => {
  return crypto.createHash("sha256").update(password, "utf8").digest("hex");
};
export async function login() {
  // console.log("[Info] Configuring login parameters...", config.deye);
  // console.log("[Info] Attempting to log in to Deye API...");
  // console.log("[Info] Deye password:", sha256(config.deye.password));

  const res = await axios.post(
    `${config.deye.baseUrl}/account/token?appId=${config.deye.appId}`,
    {
      email: config.deye.username,
      password: sha256(config.deye.password),
      appSecret: config.deye.appSecret,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  // console.log("[Info] Login response:", res.data);
  const token = res.data.accessToken;

  const expiresIn = res.data.expiresIn || 3600;

  tokenManager.setToken(token, expiresIn);

  return token;
}
