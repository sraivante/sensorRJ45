package com.industrial.monitor.controller;

import com.industrial.monitor.dto.SensorTypeDto;
import com.industrial.monitor.service.SensorTypeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensor-types")
@RequiredArgsConstructor
public class SensorTypeController {

    private final SensorTypeService sensorTypeService;

    @GetMapping
    public ResponseEntity<List<SensorTypeDto>> getAllSensorTypes() {
        return ResponseEntity.ok(sensorTypeService.getAllSensorTypes());
    }

    @PostMapping
    public ResponseEntity<SensorTypeDto> createSensorType(@Valid @RequestBody SensorTypeDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(sensorTypeService.createSensorType(dto));
    }
}
