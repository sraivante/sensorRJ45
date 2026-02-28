package com.industrial.monitor.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConfigurationProperties(prefix = "modbus")
@Getter
@Setter
public class ModbusConfig {
    private String host = "192.168.1.100";
    private int port = 502;
    private long pollingIntervalMs = 2000;
    private int connectionTimeoutMs = 3000;
    private int retryCount = 3;
    private long retryDelayMs = 1000;
    private boolean enabled = true;
}
