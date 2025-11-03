# 🏋️‍♀️ Fitness Microservices App

This is a **microservices-based fitness application** built using **Spring Boot**, **React**, and **Keycloak** for authentication.  
The project follows a scalable architecture with independent frontend and backend codebases maintained in separate branches.
<img width="1441" height="685" alt="Screenshot 2025-11-03 at 1 44 02 PM" src="https://github.com/user-attachments/assets/d5cb2ddd-5c77-4969-b505-0ec040168935" />



---

## 🚀 Project Overview

The application enables users to:
- Register and authenticate securely using **Keycloak**
- Manage **fitness activities** and personalized **AI-based recommendations**
- Store and validate user data via a **microservices backend**
- Interact through a responsive **React frontend**

---

## 🧩 Tech Stack

### 🖥️ Frontend (`firstBranch`)
- **React.js**
- **Tailwind CSS / Material UI**
- **Axios** for API communication
- **React Router DOM** for client-side routing

### ⚙️ Backend (`main`)
- **Spring Boot (Microservices Architecture)**
- **Spring Cloud Gateway** for API routing
- **Eureka Server** for service discovery
- **Spring Security + Keycloak** for authentication
- **PostgreSQL** for persistent data storage
- **WebClient** for inter-service communication

---

## 🏗️ Microservices Architecture

| Service Name        | Port | Status | Description |
|---------------------|------|---------|-------------|
| **Eureka Server**   | 8761 | ✅ UP | Service registry for discovery |
| **Gateway Service** | 8085 | ✅ UP | API gateway that routes all requests |
| **User Service**    | 8086 | ✅ UP | Manages user registration and validation |
| **Activity Service**| 8082 | ✅ UP | Handles fitness activity management |
| **AI Service**      | 8083 | ✅ UP | Provides AI-based activity recommendations |

---

## 🔐 Authentication with Keycloak


The app uses **Keycloak** as the Identity Provider (IdP).

- **Realm:** `fitness-app`
- **Token Type:** JWT (JSON Web Token)
- **Auth Server URL:** `http://localhost:8181/realms/fitness-app`
- **Gateway Validation:**  
  Configured via  
  ```properties
  spring.security.oauth2.resourceserver.jwt.jwk-set-uri=http://localhost:8181/realms/fitness-app/protocol/openid-connect/certs
User Synchronization:
A custom filter (KeycloakUserSyncFilter) in the Gateway automatically:

Extracts user details from the JWT token

Checks user existence in the User Service

Registers the user automatically if missing

## 🧠 AI Recommendation Engine
The AI Service provides personalized fitness activity recommendations based on user preferences and activity history.
It uses external API integration and Spring WebClient for communication with other services.

## 📁 Branches
Branch	Description
main	Contains the Spring Boot backend microservices
firstBranch	Contains the React frontend

## ⚡ Getting Started
1️⃣ Clone the Repository
bash
Copy code
git clone https://github.com/shuva-shree/fitness-microservices.git
cd fitness-microservices
2️⃣ Backend Setup
bash
Copy code
git checkout main
./mvnw clean install
Start the following services individually:

Eureka Server (port 8761)

Gateway Service (port 8085)

User Service (port 8086)

Activity Service (port 8082)

AI Service (port 8083)

Ensure PostgreSQL is running locally and configured in application.properties.

3️⃣ Frontend Setup
bash
Copy code
git checkout firstBranch
npm install
npm start
🧾 Environment Variables
Backend
Variable	Description
SPRING_DATASOURCE_URL	PostgreSQL database URL
KEYCLOAK_AUTH_SERVER_URL	Keycloak realm URL
EUREKA_CLIENT_SERVICEURL_DEFAULTZONE	Eureka registry URL

Frontend
Variable	Description
REACT_APP_API_BASE_URL	Gateway base URL (e.g., http://localhost:8085)

## 🧩 API Gateway Routes
Path	Service	Description
/api/users/**	User Service (8086)	User registration and validation
/api/activities/**	Activity Service (8082)	Manage fitness activities
/api/recommendations/**	AI Service (8083)	Generate AI-based recommendations

## 🧑‍💻 Author
👩‍💻 Shuvashree Baisya
Built with ❤️ using Java, React, and Cloud-native technologies.
🔗 GitHub Profile

📜 License
This project is licensed under the MIT License — feel free to use, modify, and distribute with attribution.

🧭 Future Enhancements
 Docker Compose setup for full stack deployment

 CI/CD pipeline with GitHub Actions

 Add caching with Redis

 Logging and monitoring with ELK Stack

 Analytics dashboard for activity insights
