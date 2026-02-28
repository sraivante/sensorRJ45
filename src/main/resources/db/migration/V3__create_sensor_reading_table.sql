CREATE TABLE sensor_reading (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sensor_id BIGINT NOT NULL,
    value DOUBLE NOT NULL,
    raw_value INT,
    timestamp DATETIME NOT NULL,
    quality VARCHAR(50) DEFAULT 'GOOD',
    FOREIGN KEY (sensor_id) REFERENCES sensor(id),
    INDEX idx_reading_sensor_timestamp (sensor_id, timestamp DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
