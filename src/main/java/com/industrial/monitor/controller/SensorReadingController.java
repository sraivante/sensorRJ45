package com.industrial.monitor.controller;

import com.industrial.monitor.dto.SensorReadingDto;
import com.industrial.monitor.service.SensorReadingService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/readings")
@RequiredArgsConstructor
public class SensorReadingController {

    private final SensorReadingService readingService;

    @GetMapping("/{sensorId}")
    public ResponseEntity<List<SensorReadingDto>> getReadings(
            @PathVariable Long sensorId,
            @RequestParam(defaultValue = "100") int limit) {
        return ResponseEntity.ok(readingService.getRecentReadings(sensorId, limit));
    }

    @GetMapping("/{sensorId}/history")
    public ResponseEntity<List<SensorReadingDto>> getHistory(
            @PathVariable Long sensorId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return ResponseEntity.ok(readingService.getReadingsBetween(sensorId, from, to));
    }

    @GetMapping("/{sensorId}/latest")
    public ResponseEntity<SensorReadingDto> getLatest(@PathVariable Long sensorId) {
        SensorReadingDto latest = readingService.getLatestReading(sensorId);
        return latest != null ? ResponseEntity.ok(latest) : ResponseEntity.noContent().build();
    }
}
