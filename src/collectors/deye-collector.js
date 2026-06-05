import { getRealtimeData } from "../services/deye-api.js";

import { publish } from "../services/mqtt-service.js";

import { normalizeRealtime } from "../utils/normalize.js";

const DEVICE_ID = process.env.DEYE_DEVICE_ID;

export async function collect() {
  try {
    const raw = await getRealtimeData([DEVICE_ID]);

    const data = normalizeRealtime(raw, process.env.MQTT_TOPIC);

    publish(process.env.MQTT_TOPIC, data);

    console.log(data);
  } catch (err) {
    console.error("collect failed", err.message);
  }
}
