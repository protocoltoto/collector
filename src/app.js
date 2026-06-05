import dotenv from "dotenv";

dotenv.config();
import tokenManager from "./services/token-manager.js";
import { login } from "./services/deye-auth.js";
import {
  getStationList,
} from "./services/deye-api.js";
import { collect } from "./collectors/deye-collector.js";
import { collectLatest } from "./collectors/deye-station-collector.js";

console.log("Deye collector started");

async function bootstrap() {
  await login();
  let stationlistResponse = await getStationList();
  if (!stationlistResponse) {
    console.error("Failed to retrieve station list");
    return;
  }
  const staionList = stationlistResponse.stationList || [];
  if (staionList.length === 0) {
    console.error("No stations found for the user");
    return;
  }
  const station =
    stationlistResponse.stationList?.length > 1
      ? stationlistResponse.stationList.find(
          (s) => s.name == process.env.DEYE_STATION_NAME,
        )
      : stationlistResponse.stationList[0];
  tokenManager.setStationId(station.id);
}

await bootstrap();

// collect();
// setInterval(collect, 30000);

// latest sync every hour
collectLatest();

setInterval(collectLatest, 30 * 1000);
