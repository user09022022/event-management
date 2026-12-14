# Event Management Platform

CSIS 3380 – Full Stack Web Programming

Student: Giovan Alarcon

## Description

A full-stack event management application using React, Vite, Express, Mongoose and MongoDB. The application allows users to create events, update ticket prices, cancel events and calculate total capacity and potential revenue.

## Run Backend Locally

Make sure MongoDB is running locally.

```bash
cd backend
npm install
npm run seed
npm start
```

Backend API: http://localhost:5001/api/events

Run the seed command only once on an empty database.

## Run Frontend Locally

Open a second terminal from the main project folder.

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | Get all events |
| POST | /api/events | Create an event |
| PUT | /api/events/:id | Update ticket price |
| DELETE | /api/events/:id | Delete an event |

## Deployment URLs

Frontend (Vercel):
https://event-management-nine-smoky.vercel.app/

Backend API (Render):
https://event-management-api-19xh.onrender.com/api/events

Database: MongoDB Atlas

## Environment Variables

Backend: MONGO_URI

Frontend: VITE_API_URL

Local default values are configured in the source code. Cloud credentials are configured through the deployment services.

## Original Starter Files

The original HTML, CSS and JavaScript files are preserved in the starter-vanilla folder.
