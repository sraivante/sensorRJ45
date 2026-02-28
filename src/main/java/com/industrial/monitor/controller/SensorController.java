package com.industrial.monitor.controller;

import com.industrial.monitor.domain.enums.SensorStatus;
import com.industrial.monitor.dto.SensorConfigRequest;
import com.industrial.monitor.dto.SensorDto;
import com.industrial.monitor.service.SensorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensors")
@RequiredArgsConstructor
public class SensorController {

    private final SensorService sensorService;

    @GetMapping
    public ResponseEntity<List<SensorDto>> getAllSensors() {
        return ResponseEntity.ok(sensorService.getAllSensors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SensorDto> getSensor(@PathVariable Long id) {
        return ResponseEntity.ok(sensorService.getSensorById(id));
    }

    @PostMapping
    public ResponseEntity<SensorDto> createSensor(@Valid @RequestBody SensorConfigRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(sensorService.createSensor(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SensorDto> updateSensor(
            @PathVariable Long id,
            @Valid @RequestBody SensorConfigRequest request) {
        return ResponseEntity.ok(sensorService.updateSensor(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSensor(@PathVariable Long id) {
        sensorService.deleteSensor(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<SensorDto> updateStatus(
            @PathVariable Long id,
            @RequestParam SensorStatus status) {
        return ResponseEntity.ok(sensorService.updateStatus(id, status));
    }
}
