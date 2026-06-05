import fs from "fs";

class TokenManager {
  constructor() {
    this.token = null;
    this.stationId = null;

    this.expireAt = 0;

    this.load();
  }

  setToken(token, expiresInSec = 3600) {
    this.token = token;

    this.expireAt = Date.now() + (expiresInSec - 60) * 1000;

    this.save();
  }

  getToken() {
    return this.token;
  }

  isExpired() {
    return !this.token || Date.now() >= this.expireAt;
  }

  setStationId(id) {
    this.stationId = id;
  }

  getStationId() {
    return this.stationId;
  }

  save() {
    fs.writeFileSync(
      "./token.json",
      JSON.stringify(
        {
          token: this.token,
          expireAt: this.expireAt,
        },
        null,
        2,
      ),
    );
  }

  load() {
    if (!fs.existsSync("./token.json")) {
      return;
    }

    const data = JSON.parse(fs.readFileSync("./token.json"));

    this.token = data.token;
    this.expireAt = data.expireAt;
  }

  clear() {
    this.token = null;
    this.expireAt = 0;
  }
}

export default new TokenManager();
