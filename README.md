# Mini DC Collector

Mini DC Collector is a lightweight telemetry ingestion service for the Mini DC platform.

Its primary responsibility is to collect data from energy devices, normalize records into a common schema, and publish events to MQTT for downstream consumers.

The collector intentionally contains no optimization, automation, or business logic. It acts as a stateless data acquisition layer that provides a clean and consistent event stream for other services.

## Responsibilities

* Poll device APIs (e.g. Deye inverter)
* Collect real-time telemetry
* Collect historical telemetry
* Normalize device-specific payloads
* Add collection metadata and timestamps
* Publish records to MQTT
* Handle API retries and transient failures
* Isolate device-specific integrations from consumers

## Architecture

```text
┌───────────────┐
│ Device APIs   │
│ Deye, Meter   │
└───────┬───────┘
        │
        ▼
┌─────────────────┐
│ Mini DC         │
│ Collector       │
└────────┬────────┘
         │ MQTT
         ▼
┌─────────────────┐
│ MQTT Broker     │
└────────┬────────┘
         │
         ├── Home Assistant
         ├── InfluxDB
         ├── Grafana
         ├── Brain Service
         └── Future AI Services
```

## Data Flow

```text
Device API
    │
    ▼
Fetch Data
    │
    ▼
Normalize Payload
    │
    ▼
Add Metadata
    │
    ▼
Publish MQTT Event
```

## Record Format

All device data should be transformed into a normalized JSON structure.

Example realtime record:

```json
{
  "record_type": "realtime",
  "collector_ts": 1780593827,
  "source_ts": 1780593718,
  "battery_soc": 75,
  "battery_power_w": 781,
  "battery_charging": -781,
  "pv_power_w": 0,
  "load_power_w": 782,
  "grid_power_w": 21
}
```

## MQTT Topics

Example topic structure:

```text
mini-dc/
├── realtime
├── history
├── status
└── event
```

Examples:

```text
mini-dc/deye/realtime
mini-dc/deye/history
mini-dc/deye/status
```

## Design Principles

### Stateless

The collector should not maintain business state. State management belongs to downstream services.

### Device Agnostic

Device-specific API logic should be isolated in adapters.

### Normalize Early

Consumers should receive a consistent schema regardless of the original device format.

### MQTT First

MQTT serves as the platform event bus and integration layer.

### No Business Logic

The collector must not:

* Optimize battery charging
* Control devices
* Make scheduling decisions
* Execute automation workflows

These responsibilities belong to the Brain service and Home Assistant.

## Project Structure

```text
collector/
├── src/
│   ├── adapters/
│   │   └── deye/
│   ├── services/
│   │   ├── mqtt/
│   │   └── collector/
│   ├── models/
│   ├── config/
│   └── index.js
├── test/
├── package.json
└── README.md
```

## Future Integrations

* Additional inverter vendors
* Smart meters
* Weather services
* EV chargers
* Battery systems
* Generator monitoring

## License

Private project for Mini DC platform.
