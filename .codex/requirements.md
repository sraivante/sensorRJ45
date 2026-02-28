# Functional Requirements

## R1 Sensor Types
- CRUD sensor types.
- Fields: display name, unit, min/max value, icon name.

## R2 Sensors
- CRUD sensors.
- Fields: name, sensorTypeId, modbusUnitId, registerAddress, dataType, scale, offset, location, status.
- Status toggle: ACTIVE/INACTIVE/ERROR.

## R3 Readings
- Persist readings with timestamp and value.
- Fetch latest reading per sensor.
- Fetch recent N readings.
- Fetch historical readings by time range.

## R4 Dashboard
- Show sensor cards with current values.
- Show chart per sensor.
- Show Modbus connection status.
- Support live updates via WebSocket topic(s).

## R5 Database and Startup
- Use Flyway migrations for schema + seed data.
- On startup, if DB does not exist, create it automatically.
- Migrations must be idempotent and versioned.

## Non-Functional
- Clean error handling for API failures.
- No blank screen on frontend runtime error (show visible fallback).
- One-command build support.

