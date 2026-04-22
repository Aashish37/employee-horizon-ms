# Lumina: Employee Horizon Microservices System

[![Java Version](https://img.shields.io/badge/Java-21-orange.svg)](https://www.oracle.com/java/technologies/downloads/#java21)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.4-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Microservices](https://img.shields.io/badge/Architecture-Microservices-blue.svg)](#)
[![Docker](https://img.shields.io/badge/Docker-Enabled-blue.svg)](#)

A high-performance, production-ready Employee Management System built with a cutting-edge **Java 21** and **Spring Boot 3.x** microservices backend, complemented by a sophisticated **Bold Typography** React dashboard.

---

## 🏗️ The Architecture

Lumina follows a **decentralized, service-oriented architecture**. Each business capability is encapsulated within its own microservice, ensuring independent scalability and fault isolation.

```mermaid
graph TD
    subgraph "External Layer"
        Client[React Dashboard :3000]
    end

    subgraph "Infrastructure Layer"
        Gateway[Spring Cloud Gateway :3000]
        Discovery[Eureka Server :8761]
        Config[Config Server / Properties]
    end

    subgraph "Core Business Layer"
        Auth[Auth Service :8081]
        Emp[Employee Service :8082]
        Dept[Department Service :8083]
    end

    subgraph "Data Layer"
        AuthDB[(Auth DB)]
        EmpDB[(Employee DB)]
        DeptDB[(Dept DB)]
    end

    Client --> Gateway
    Gateway -- Discovery Lookup --> Discovery
    Gateway --> Auth
    Gateway --> Emp
    Gateway --> Dept
    
    Auth --> AuthDB
    Emp --> EmpDB
    Dept --> DeptDB
    
    Emp -- OpenFeign --> Dept
```

---

## 💡 The "Why" - Engineering Decisions

### 1. Why Microservices?
In a modern enterprise, an Employee Management System (EMS) is often more than just a list of names. It involves payroll, attendance, benefits, and performance. 
- **Scalability**: If the `Payroll` module (future) becomes computationally heavy, we can scale it without touching the `Employee` records.
- **Resilience**: If the `Department` service goes down, employees can still log in and view their personal profiles via the `Auth` and `Employee` services.

### 2. Why Java 21?
We use the latest LTS (Long Term Support) version of Java.
- **Virtual Threads (Project Loom)**: Ready to handle high-concurrency request loads in the API Gateway with minimal memory footprint.
- **Modern Syntax**: Utilizes Records, Pattern Matching, and Sealed Classes for cleaner, more maintainable code.

### 3. Why Spring Cloud Gateway & Eureka?
- **Gateway**: Provides a single entry point, handling cross-cutting concerns like security, rate limiting, and request transformation.
- **Eureka**: Allows for "location transparency." Services don't need hardcoded URLs for each other; they just ask Eureka "where is the employee-service?"

---

## 🛠️ The "How" - Implementation Details

### Security Pattern
We implemented **Stateless JWT Authentication**. 
1. User logs in to `Auth-Service`.
2. Service validates credentials and signs a JWT.
3. Client stores JWT and sends it in the `Authorization` header for all requests to the `Gateway`.
4. The `Gateway` (or individual services) validates the token signature without hitting a database, ensuring high performance.

### Data Isolation
Following the **Database-per-Service** pattern, each service has its own schema. This prevents "tight coupling" at the database level, allowing each team to change their data structure without affecting others.

---

## 🚀 Key Features

- **Service Discovery**: Self-healing registration with Netflix Eureka.
- **Centralized Routing**: API Gateway management.
- **Stateless Auth**: Spring Security + JJWT.
- **Reactive UI**: React (TS) frontend with `motion` for fluid state transitions.
- **Persistence**: Spring Data JPA with H2 (Development) and easy migration to PostgreSQL/MySQL.
- **Containerization**: End-to-end Docker support with `docker-compose`.
- **Documentation**: Swagger/OpenAPI 3.0 at `/swagger-ui/index.html`.

---

## 📂 Project Structure

```text
/
├── ems-parent/             # Root Maven Project
│   ├── eureka-server/      # Discovery Server
│   ├── api-gateway/        # Routing & Filtering
│   ├── auth-service/       # Identity Management
│   ├── employee-service/   # Core Employee Logic
│   └── department-service/ # Organizational Units
├── src/                    # React Frontend Source
├── README.md               # You are here
└── docker-compose.yml      # Cluster Orchestration
```

---

## 🏁 Getting Started

### Prerequisites
- **JDK 21**
- **Maven 3.8+**
- **Docker Desktop** (Optional)

### Local Development (Manual)
1. **Eureka Server**: Run `java -jar eureka-server.jar` (Port 8761)
2. **Support Services**: Run Auth, Employee, and Department services.
3. **Gateway**: Run the Gateway last (Port 3000).

### Local Development (Docker)
The easiest way to see the full cluster in action:
```bash
cd ems-parent
mvn clean install
docker-compose up --build
```

---

## 💾 Database & Demo Data

### Database Configuration
Lumina uses the **Database-per-Service** pattern to ensure loose coupling. By default, the system is configured with in-memory **H2 Databases** for zero-setup local development.

| Service | Database Type | JDBC URL (Default) | Credentials |
| :--- | :--- | :--- | :--- |
| **Auth** | H2 (In-Memory) | `jdbc:h2:mem:authdb` | `sa` / `password` |
| **Employee** | H2 (In-Memory) | `jdbc:h2:mem:employeedb` | `sa` / `password` |
| **Department** | H2 (In-Memory) | `jdbc:h2:mem:departmentdb` | `sa` / `password` |

> **Pro-Tip:** To use a persistent database like **MySQL** or **Postgres**, update the `spring.datasource` properties in each service's `application.properties` and add the respective driver dependency to their `pom.xml`.

### 🧪 Getting Started with Demo Data
Once the system is running, you can use these payloads via the **API Gateway (Port 3000)** to populate your cluster.

#### 1. Create a Department
`POST http://localhost:3000/departments`
```json
{
  "name": "Engineering",
  "description": "Software Development and Systems",
  "departmentCode": "ENG-001"
}
```

#### 2. Register a User (Auth)
`POST http://localhost:3000/auth/register`
```json
{
  "name": "admin",
  "email": "admin@lumina.com",
  "password": "securepassword",
  "role": "ADMIN"
}
```

#### 3. Create an Employee
`POST http://localhost:3000/employees`
```json
{
  "firstName": "Nikola",
  "lastName": "Tesla",
  "email": "nikola.tesla@lumina.com",
  "designation": "Chief Scientist",
  "salary": 150000,
  "departmentId": "1"
}
```

---

## ☁️ Deployment Guide

Lumina is designed to be cloud-native and can be deployed using several strategies:

### 1. Docker Compose (Recommended for Testing)
Easily deploy the entire stack on any VPS or local machine with Docker:
```bash
mvn clean install
docker-compose up -d
```

### 2. Kubernetes (Production Standard)
For high availability, deploy the Docker images to a K8s cluster (GKE, EKS, or AKS):
- **Service Mesh**: Consider using Istio or Linkerd instead of Eureka for more advanced traffic management.
- **ConfigMaps/Secrets**: Replace `application.properties` with K8s ConfigMaps for environment-specific variables.

### 3. Cloud Native (Heroku / AWS Elastic Beanstalk)
- Each microservice can be deployed as an individual application.
- Ensure the `EUREKA_CLIENT_SERVICEURL_DEFAULTZONE` environment variable in each service points to the deployed Eureka instance URL.

---

## 🎨 Visual Identity
The frontend follows the **Bold Typography** aesthetic:
- **Neon Colors**: Cyan (`#66FCF1`) on Pitch Black (`#0B0C10`).
- **Typography**: Industrial-grade `Inter Black` and `JetBrains Mono`.
- **System Logs**: Real-time terminal simulation for service monitoring.

---

## 👨‍💻 Author
**Aashish Makwana**

---
*Created for portfolio display. Optimized for engineering excellence.*
