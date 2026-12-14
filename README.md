
# PingPulse – Website Uptime Monitoring Application

PingPulse is a MERN stack web application that helps users monitor the availability and performance of their websites. Users can add websites, track their UP/DOWN status, view response times, and monitor website check history through a dashboard.

## Features

- **User Authentication:** Sign in using Google or email and password with Firebase Authentication.
- **Website Monitoring:** Add websites using their URLs.
- **Monitor Management:** View, edit, pause, resume, and delete monitors.
- **Automatic Health Checks:** Scheduled checks determine whether websites are UP or DOWN.
- **Dashboard:** View total monitors, UP websites, DOWN websites, uptime statistics, and response times.
- **Monitoring History:** View previous website checks and their results.
- **Activity Page:** Review monitoring activity.
- **Profile Settings:** Update profile information and change the application theme.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Recharts
- Lucide React
- Firebase Authentication

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Firebase Admin SDK
- Node-Cron

## Project Structure

```text
PingPulse/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── firebase.js
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- Firebase project with Authentication enabled
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/hazeena615-ops/PingPulse-.git
cd PingPulse-
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Configure Firebase Admin credentials securely. Keep the service-account JSON file private and never commit it to GitHub.

### 3. Start the Backend

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

Configure the Firebase web application settings in `client/src/firebase.js` using your own Firebase project configuration.

### 5. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## Application Screenshots
<img width="945" height="511" alt="login page" src="https://github.com/user-attachments/assets/0b677128-0f20-484e-8699-f3c786418421" />
<img width="937" height="442" alt="Dashboard" src="https://github.com/user-attachments/assets/313ee10f-0463-444f-b6fd-4130605ba47b" />
<img width="947" height="436" alt="Monitor History" src="https://github.com/user-attachments/assets/59614b5c-364b-475b-affe-d2f5dfb4369b" />
<img width="953" height="451" alt="Monitors" src="https://github.com/user-attachments/assets/af8c12be-93df-420c-a30b-48608dfe15af" />
<img width="941" height="441" alt="Activities" src="https://github.com/user-attachments/assets/e279823f-119a-40b0-8783-e3bdfa386319" />
<img width="933" height="439" alt="settings" src="https://github.com/user-attachments/assets/dd48cced-d137-49a8-84e5-8df34a85cc90" />


## Code0 AI Development Experience

The Code0 VS Code extension was used during development to review code, investigate possible issues, and support development decisions.

### Activity 1: Backend Code Review

<img width="572" height="176" alt="Activity 1" src="https://github.com/user-attachments/assets/9c6291eb-6cdc-458f-90e1-b31a1327c8d4" />

**Objective:** Review the backend application for code duplication, potential bugs, missing validations, and error-handling issues.

**How Code0 Helped:** Code0 analyzed the Express routes, controllers, authentication middleware, MongoDB models, configuration, and monitoring services.

**Suggestions Identified:**
- Duplicate URL validation logic.
- Missing ObjectId validation in the monitoring history endpoint.
- Potential authorization and concurrency concerns in monitor toggling.
- Inconsistencies between controller-level and model-level validation.
- Opportunities to improve centralized error handling.
- Security considerations for Firebase service-account credentials.

**Independent Verification:** The suggestions were reviewed against the existing implementation. Potential authorization concerns were treated as items requiring verification rather than confirmed vulnerabilities.

**Outcome:** The review helped identify areas for further investigation and improvements in backend validation, security, error handling, and maintainability.

**Code Changes:** No files were modified during this review activity.

### Activity 2: React Frontend Code Review

<img width="584" height="191" alt="Activity 2" src="https://github.com/user-attachments/assets/a84f9a68-a2f9-49b6-9fa9-458a4693d52c" />

**Objective:** Review the PingPulse React frontend to identify potential bugs, duplicate code, API integration issues, missing validations, and UI improvements.

**How Code0 Helped:**

I used the Code0 VS Code extension to analyze the React application, including pages, reusable components, Firebase authentication, API services, and dashboard functionality.

**Suggestions Identified:**
- Identified duplicated form structures in the Add Monitor and Edit Monitor modals.
- Suggested improvements to API configuration by avoiding a hardcoded localhost URL.
- Highlighted opportunities to optimize computed values using React memoization.
- Identified multiple history API requests in the Activity page.
- Suggested improving error handling for dashboard API requests.
- Recommended improvements to modal accessibility and user interface feedback.

**Independent Verification:**

I reviewed the suggestions and evaluated their technical accuracy. I identified that Promise.all executes the history requests concurrently, although the current implementation still makes multiple API calls. I also considered Firebase token refresh behavior and confirmed that some optimization suggestions were not necessarily critical bugs.

**Outcome:**

The review provided a better understanding of frontend code organization, API integration, React performance considerations, and usability improvements.

**Code Changes:** No files were modified during this review activity.

### Activity 3: Firebase Authentication and API Security Review

<img width="580" height="305" alt="Activity 3" src="https://github.com/user-attachments/assets/c3a8264e-a14e-4e5a-a738-915d96689abb" />

**Objective:** Review the authentication and security implementation of PingPulse, including Firebase configuration, backend token verification, protected routes, API requests, and sensitive credentials.

**How Code0 Helped:**

I used the Code0 VS Code extension to analyze the Firebase client configuration, Firebase Admin SDK integration, authentication middleware, protected Express routes, and API service.

**Suggestions Identified:**
- Review the handling and storage of Firebase service-account credentials.
- Verify resource ownership checks across protected controller operations.
- Consider using environment-based configuration for the API base URL.
- Review CORS configuration and API error handling.
- Consider rate limiting and additional production security hardening.

**Independent Verification:**

I reviewed Code0's findings against the existing implementation. I also considered the Firebase Admin SDK's built-in ID token verification and distinguished public Firebase client configuration from private service-account credentials.

**Outcome:**

The review improved my understanding of Firebase authentication, token verification, resource-level authorization, credential protection, and API security considerations.

**Code Changes:** No files were modified during this review activity.

### Activity 4: Monitoring Service and Scheduler Reliability Review
<img width="572" height="232" alt="Activity 4" src="https://github.com/user-attachments/assets/e2f116db-fad6-47c8-aa6f-b3d365c42a6f" />

**Objective:** Review the reliability of PingPulse's website monitoring functionality, including website availability checks, scheduler execution, error handling, MongoDB storage, and scalability.

**How Code0 Helped:**

I used the Code0 VS Code extension to analyze the monitoring service, scheduler, database models, history controller, statistics controller, and application startup flow.

**Suggestions Identified:**
- Identified opportunities to improve monitoring concurrency when handling multiple websites.
- Highlighted the reliability considerations of storing monitoring checks and updating monitor status separately.
- Suggested reviewing HTTP response status classification.
- Identified opportunities to optimize DNS lookups and database operations.
- Highlighted multiple API requests made when retrieving monitoring history.
- Suggested additional production hardening, including rate limiting.

**Independent Verification:**

I critically reviewed Code0's findings and evaluated the scheduler's interval-based database query. I identified that running the scheduler every minute does not automatically cause duplicate website checks because monitors are filtered according to their configured intervals and last check time. I also reviewed the paused-monitor filtering and manual redirect behavior.

**Outcome:**

This activity improved my understanding of scheduled background jobs, asynchronous website monitoring, HTTP response handling, MongoDB data consistency, and performance considerations.

**Code Changes:** No files were modified during this review activity.

## Security

- Never commit `.env` files or Firebase service-account credentials.
- Keep private API keys and database credentials out of the repository.
- Use your own configuration when running the application.

## Author

Developed as a full-stack web development project using the MERN stack.
