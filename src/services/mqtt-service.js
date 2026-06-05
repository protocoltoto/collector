import mqtt from "mqtt";

import config from "../config/env.js";

const client = mqtt.connect(
  config.mqtt.host,
  // {
  //   username: config.mqtt.username,
  //   password: config.mqtt.password
  // }
);

client.on("connect", () => {
  console.log("MQTT connected");
});

export function publish(topic, payload) {
  client.publish(topic, JSON.stringify(payload));
}
