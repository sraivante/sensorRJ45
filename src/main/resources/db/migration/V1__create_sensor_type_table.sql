CREATE TABLE sensor_type (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    min_value DOUBLE,
    max_value DOUBLE,
    icon_name VARCHAR(20)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
