package com.industrial.monitor.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ModbusStatusDto {
    private boolean connected;
    private String host;
    private int port;
    private boolean pollingEnabled;
    private long pollingIntervalMs;
}
