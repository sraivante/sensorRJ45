package com.industrial.monitor.controller;

import com.industrial.monitor.dto.DashboardSummaryDto;
import com.industrial.monitor.dto.ModbusStatusDto;
import com.industrial.monitor.dto.SensorDto;
import com.industrial.monitor.dto.SensorReadingDto;
import com.industrial.monitor.service.ModbusConnectionManager;
import com.industrial.monitor.service.SensorReadingService;
import com.industrial.monitor.service.SensorService;
import com.industrial.monitor.config.ModbusConfig;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final SensorService sensorService;
    private final SensorReadingService readingService;
    private final ModbusConnectionManager modbusConnectionManager;
    private final ModbusConfig modbusConfig;

    @GetMapping("/summary")
    public ResponseEntity<List<DashboardSummaryDto>> getSummary() {
        List<SensorDto> sensors = sensorService.getAllSensors();
        List<DashboardSummaryDto> summaries = sensors.stream()
                .map(sensor -> {
                    SensorReadingDto latest = readingService.getLatestReading(sensor.getId());
                    return new DashboardSummaryDto(sensor, latest);
                })
                .toList();
        return ResponseEntity.ok(summaries);
    }

    @GetMapping("/modbus-status")
    public ResponseEntity<ModbusStatusDto> getModbusStatus() {
        return ResponseEntity.ok(new ModbusStatusDto(
                modbusConnectionManager.isConnected(),
                modbusConfig.getHost(),
                modbusConfig.getPort(),
                modbusConfig.isEnabled(),
                modbusConfig.getPollingIntervalMs()
        ));
    }
}
