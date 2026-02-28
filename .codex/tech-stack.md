# Tech Stack

## Backend
- Java 21
- Spring Boot 3.x
- Spring Web, Spring Data JPA, Validation, WebSocket
- Flyway migrations
- MySQL (JDBC URL must support `createDatabaseIfNotExist=true`)
- Maven build

## Frontend
- React 18
- Vite
- Tailwind CSS
- Axios
- Recharts
- STOMP + SockJS

## Architecture
- Backend packages:
  - `controller`
  - `service`
  - `repository`
  - `domain/entity`
  - `dto`
  - `config`
- Frontend modules:
  - `pages`
  - `components/*`
  - `api`
  - `hooks`
  - `utils`

