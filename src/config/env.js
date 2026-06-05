import dotenv from "dotenv";

dotenv.config();
export default {
  deye: {
    username: process.env.DEYE_USER,
    password: process.env.DEYE_PASS,
    baseUrl: process.env.DEYE_BASE_URL,
    appId: process.env.DEYE_APP_ID,
    appSecret: process.env.DEYE_APP_SECRET,
    deviceId: process.env.DEYE_DEVICE_ID,
    stationId: process.env.DEYE_STATION_ID,
    stationName: process.env.DEYE_STATION_NAME
  },

  mqtt: {
    host: process.env.MQTT_HOST,
    username: process.env.MQTT_USER,
    password: process.env.MQTT_PASS,
    topics: process.env.MQTT_TOPICS || "mini-dc/+/+/+"
  }
};