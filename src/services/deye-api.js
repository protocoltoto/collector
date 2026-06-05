import axios from "axios";

import config from "../config/env.js";

import tokenManager from "./token-manager.js";
import { login } from "./deye-auth.js";

async function getAccessToken() {
  if (tokenManager.isExpired()) {
    await login();
  }

  return tokenManager.getToken();
}

export async function getDevicelist(
  data = {
    deviceList: [],
  },
) {
  const token = await getAccessToken();
  let res = null;
  try {
    res = await axios.post(`${config.deye.baseUrl}device/lastest`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (err) {
    console.error("Failed to fetch device list", err);
    throw err;
  } finally {
    return res.data;
  }
}

export async function getRealtimeData(deviceId) {
  const token = await getAccessToken();
  let res = null;
  try {
    res = await axios.post(
      `${config.deye.baseUrl}device/latest`,
      { deviceId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  } catch (err) {
    console.error("Failed to fetch realtime data", err);
    throw err;
  } finally {
    return res.data;
  }
}

export async function getStationList() {
  const token = await getAccessToken();
  let res = null;
  try {
    res = await axios.post(
      `${config.deye.baseUrl}station/list`,
      {
        page: 1,
        size: 50,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  } catch (err) {
    console.error("Failed to fetch station list", err);
    throw err;
  } finally {
    return res.data;
  }
}

export async function getStationLatest(stationId) {
  console.log("[Debug] Fetching latest data for station ID:", stationId);
  const token = await getAccessToken();
  let res;
  try {
    res = await axios.post(`${config.deye.baseUrl}station/latest`, stationId, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("Station latest response:", res.data);
  } catch (err) {
    console.error("Failed to fetch station latest data", err);
    throw err;
  }

  return res.data;
}
