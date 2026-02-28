package com.industrial.monitor.service;

import com.industrial.monitor.domain.entity.Sensor;
import com.industrial.monitor.domain.entity.SensorReading;
import com.industrial.monitor.dto.SensorReadingDto;
import com.industrial.monitor.repository.SensorReadingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SensorReadingService {

    private final SensorReadingRepository readingRepository;

    @Transactional
    public SensorReading saveReading(Sensor sensor, double value, Integer rawValue, String quality) {
        SensorReading reading = new SensorReading();
        reading.setSensor(sensor);
        reading.setValue(value);
        reading.setRawValue(rawValue);
        reading.setQuality(quality);
        reading.setTimestamp(LocalDateTime.now());
        return readingRepository.save(reading);
    }

    public List<SensorReadingDto> getRecentReadings(Long sensorId, int limit) {
        List<SensorReadingDto> readings = readingRepository
                .findRecentBySensorId(sensorId, PageRequest.of(0, limit))
                .stream()
                .map(SensorReadingDto::from)
                .toList();
        // Reverse to get chronological order (oldest first for charts)
        List<SensorReadingDto> mutableList = new java.util.ArrayList<>(readings);
        Collections.reverse(mutableList);
        return mutableList;
    }

    public List<SensorReadingDto> getReadingsBetween(Long sensorId, LocalDateTime from, LocalDateTime to) {
        return readingRepository
                .findBySensorIdAndTimestampBetweenOrderByTimestampAsc(sensorId, from, to)
                .stream()
                .map(SensorReadingDto::from)
                .toList();
    }

    public SensorReadingDto getLatestReading(Long sensorId) {
        return readingRepository.findFirstBySensorIdOrderByTimestampDesc(sensorId)
                .map(SensorReadingDto::from)
                .orElse(null);
    }
}
