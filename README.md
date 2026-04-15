# HNG14 DevOps Stage 1 - Personal API

This is a simple personal API built for the HNG DevOps Stage 1 task using minimal Node.js/Express.
It exposes three JSON endpoints and is deployed publicly behind an Nginx reverse proxy.

## Live Deployment

The API is deployed and accessible at: http://ajadi.online

## Tech Stack

- Node.js
- Express
- Nginx
- PM2
- Ubuntu Linux

## How to Run Locally

1. Clone the repository: `git clone https://github.com/cloud4ajadi/hng-stage1-personal-api.git`
2. Navigate into the directory: `cd hng-stage1-personal-api`
3. Install dependencies: `npm install`
4. Start the server: `node ajadi-api.js`
5. The API will be available at `http://localhost:3000`

## Endpoints

- **`GET /`**
  - Expected Response: `{"message": "API is running"}`
- **`GET /health`**
  - Expected Response: `{"message": "healthy"}`
- **`GET /me`**
  - Expected Response: `{"name":"Jamiu Ajadi","email":"cloud4ajadi@gmail.com","github":"https://github.com/cloud4ajadi"}`
