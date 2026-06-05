import moment from "moment";
export function normalizeRealtime(data,mqtttopics=null) {
  return {
    zone: mqtttopics ? mqtttopics.split("/")[1] : "zonea",
    record_type: "realtime",
    collector_ts: moment().unix(),
    source_ts: data.lastUpdateTime,

    battery_soc: Number(data.batterySOC),

    battery_power_w: Number(data.batteryPower),

    battery_charging: data.chargePower
      ? Number(data.chargePower)
      : -1 * Number(data.dischargePower),
    pv_power_w: Number(data.generationPower),

    load_power_w: Number(data.consumptionPower),

    grid_power_w: Number(data.wirePower),

    // yield_today_kwh: Number(data.yieldToday),
  };
}

export function normalizeHistory(data) {
  return data.map((row) => ({
    record_type: "history",
    collector_ts: moment().unix(),
    source_ts: data.lastUpdateTime,

    battery_soc: Number(data.batterySOC),

    battery_power_w: Number(data.batteryPower),

    battery_charging: data.chargePower
      ? Number(data.chargePower)
      : -1 * Number(data.dischargePower),
    pv_power_w: Number(data.generationPower),

    load_power_w: Number(data.consumptionPower),

    grid_power_w: Number(data.wirePower),
  }));
}
