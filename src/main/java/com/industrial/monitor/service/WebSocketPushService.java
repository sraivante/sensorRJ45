package com.industrial.monitor.service;

import com.industrial.monitor.domain.entity.SensorReading;
import com.industrial.monitor.domain.enums.SensorStatus;
import com.industrial.monitor.dto.SensorReadingDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class WebSocketPushService {

    private final SimpMessagingTemplate messagingTemplate;

    public void pushReading(Long sensorId, SensorReading reading) {
        SensorReadingDto dto = SensorReadingDto.from(reading);
        messagingTemplate.convertAndSend("/topic/sensors/" + sensorId, dto);
        messagingTemplate.convertAndSend("/topic/sensors/all", dto);
        log.debug("Pushed reading for sensor {}: {}", sensorId, dto.getValue());
    }

    public void pushStatusChange(Long sensorId, SensorStatus status) {
        messagingTemplate.convertAndSend(
                "/topic/sensors/" + sensorId + "/status",
                Map.of("sensorId", sensorId, "status", status.name())
        );
    }
}
