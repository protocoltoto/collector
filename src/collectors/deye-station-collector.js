import { getStationLatest, getDevicelist } from "../services/deye-api.js";

import { normalizeRealtime,normalizeHistory } from "../utils/normalize.js";

import { publish } from "../services/mqtt-service.js";

import config from "../config/env.js";
const STATION_ID = config.deye.stationId || process.env.DEYE_STATION_ID;

export async function collectLatest() {
  try {
    const end = new Date();

    const start = new Date(end.getTime() - 24 * 60 * 60 * 1000);
    console.log("[Debug] Station ID", STATION_ID);
    const raw = await getStationLatest({
      stationId: STATION_ID,
    });
    console.log("[Debug] Raw station latest data:", raw);

    const realtimeData = normalizeRealtime(raw);
    publish(config.mqtt.topics, realtimeData);

  } catch (err) {
    console.error("realtime collection failed", err);
  }
}
