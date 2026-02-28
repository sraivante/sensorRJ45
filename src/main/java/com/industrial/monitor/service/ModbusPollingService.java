package com.industrial.monitor.service;

import com.ghgande.j2mod.modbus.procimg.Register;
import com.industrial.monitor.config.ModbusConfig;
import com.industrial.monitor.domain.entity.Sensor;
import com.industrial.monitor.domain.entity.SensorReading;
import com.industrial.monitor.domain.enums.DataType;
import com.industrial.monitor.domain.enums.SensorStatus;
import com.industrial.monitor.exception.ModbusConnectionException;
import com.industrial.monitor.repository.SensorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ModbusPollingService {

    private final ModbusConnectionManager connectionManager;
    private final SensorRepository sensorRepository;
    private final SensorReadingService readingService;
    private final WebSocketPushService pushService;
    private final ModbusConfig config;

    @Scheduled(fixedDelayString = "${modbus.polling-interval-ms:2000}")
    public void pollAllSensors() {
        if (!config.isEnabled()) return;

        List<Sensor> activeSensors = sensorRepository.findByStatus(SensorStatus.ACTIVE);

        if (activeSensors.isEmpty()) {
            log.trace("No active sensors to poll");
            return;
        }

        for (Sensor sensor : activeSensors) {
            try {
                double value = readSensor(sensor);
                SensorReading reading = readingService.saveReading(sensor, value, null, "GOOD");
                pushService.pushReading(sensor.getId(), reading);
                log.debug("Sensor '{}': value={}", sensor.getName(), value);
            } catch (ModbusConnectionException e) {
                log.warn("Failed to read sensor '{}': {}", sensor.getName(), e.getMessage());
                handleSensorError(sensor);
            }
        }
    }

    private double readSensor(Sensor sensor) {
        Register[] registers = connectionManager.readHoldingRegisters(
                sensor.getModbusUnitId(),
                sensor.getModbusRegisterAddress(),
                sensor.getModbusRegisterCount()
        );
        double rawValue = convertRegisters(registers, sensor.getDataType());
        return rawValue * sensor.getScaleFactor() + sensor.getOffsetValue();
    }

    private double convertRegisters(Register[] registers, DataType dataType) {
        return switch (dataType) {
            case INT16 -> (short) registers[0].getValue();
            case UINT16 -> registers[0].getValue() & 0xFFFF;
            case INT32 -> {
                int high = registers[0].getValue();
                int low = registers[1].getValue();
                yield (high << 16) | (low & 0xFFFF);
            }
            case FLOAT -> {
                int high = registers[0].getValue();
                int low = registers[1].getValue();
                int combined = (high << 16) | (low & 0xFFFF);
                yield Float.intBitsToFloat(combined);
            }
        };
    }

    private void handleSensorError(Sensor sensor) {
        sensor.setStatus(SensorStatus.ERROR);
        sensorRepository.save(sensor);
        pushService.pushStatusChange(sensor.getId(), SensorStatus.ERROR);
    }
}
