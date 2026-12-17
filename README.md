# CareerTrack – Student Job Application Tracker

A full-stack MERN application designed to help students manage job and internship applications, track recruitment progress, and organize their application information in one centralized platform.

---

## 📌 Project Overview

CareerTrack is a Student Job Application Tracker developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

Students often apply to multiple companies for internships and full-time opportunities. Managing application details and tracking recruitment progress across different companies can become difficult.

CareerTrack provides a centralized platform where students can add, view, update, delete, search, and filter their job applications while monitoring their recruitment progress through an interactive dashboard.

## 🎯 Project Objective

To develop a centralized web application that enables students to manage their job and internship applications, monitor recruitment progress, and organize application information efficiently.

## ✨ Features and Functionality

### 1. Dashboard
- View the total number of job applications.
- Track applications by recruitment status.
- Monitor Applied, Interview, Selected, and Rejected applications.
- View recently added applications.
- Get an overview of recruitment progress.

### 2. Application Management
- Add new job and internship applications.
- View complete application details.
- Edit existing application information.
- Delete applications.
- Store company and job-related information.

### 3. Search and Filtering
- Search applications.
- Filter applications based on available application criteria.
- Easily find and manage specific job applications.

### 4. Interview Tracking
- Track application progress through different recruitment statuses.
- Monitor interview opportunities.
- Identify selected and rejected applications.
- View recruitment status through dashboard statistics.

### 5. MongoDB Data Management
- Store application information in MongoDB.
- Retrieve application records through backend APIs.
- Update and delete stored application records.
- Maintain application data through database integration.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | JavaScript runtime |
| Axios | API communication |
| CSS | User interface styling |
| Vite | Frontend development and build tool |
| Git & GitHub | Version control and project hosting |
| Code0 | AI-assisted development |

## 🏗️ Application Architecture

CareerTrack follows a client-server architecture using the MERN Stack.

```text
             CareerTrack
                  |
       +----------+----------+
       |                     |
    Frontend              Backend
    React.js              Node.js
       |                     |
       |                  Express.js
       |                     |
       +------ REST APIs ----+
                             |
                          MongoDB
                             |
                     Application Data
```

### Project Structure

```text
CareerTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── dashboardController.js
│   │
│   ├── models/
│   │   └── Application.js
│   │
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── dashboardRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ApplicationTable.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── context/
│   │   │   └── ApplicationContext.jsx
│   │   │
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AddApplication.jsx
│   │   │   ├── ApplicationDetails.jsx
│   │   │   ├── Applications.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditApplication.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas account)
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Krishna3334/CareerTrack.git
```

Navigate into the project directory:

```bash
cd CareerTrack
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder and configure the environment variables according to the backend configuration.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your actual connection string. Never commit your `.env` file or expose database credentials publicly.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

**Note:** Ensure the backend API base URL configured in `frontend/src/services/api.js` points to the running backend server. Adjust the example environment variable names above if your actual backend code uses different names.

## 🧪 Testing and Verification

The major application workflows were tested during development.

| Test Case | Result |
|---|---|
| Add a new application | Passed |
| View application details | Passed |
| Edit application details | Passed |
| Delete an application | Passed |
| Search applications | Passed |
| Filter applications | Passed |
| Dashboard statistics | Passed |
| Recent applications | Passed |
| Recruitment status tracking | Passed |
| MongoDB data integration | Verified |

## 📸 Application Screenshots

Screenshots of the completed application are included below.

### 1. Dashboard

<img width="959" height="453" alt="image" src="https://github.com/user-attachments/assets/675d9e62-5c75-4bce-95b4-a268cad8f83b" />


### 2. Applications List

<img width="959" height="451" alt="image" src="https://github.com/user-attachments/assets/7aa9d2fc-530d-4d3d-a87e-27e2394ac987" />


### 3. Add Application

<img width="951" height="452" alt="image" src="https://github.com/user-attachments/assets/21ca0ea9-5c61-4e56-8e23-c8b1d3d933b6" />


### 4. Application Details

<img width="950" height="449" alt="image" src="https://github.com/user-attachments/assets/7737a08a-51ce-4169-bc9c-c6e09bba672d" />


### 5. Edit Application

<img width="949" height="451" alt="image" src="https://github.com/user-attachments/assets/5a17b28f-60b5-4cf3-8569-5703fd226ad2" />


### 6. Search and Filtering

<img width="957" height="449" alt="image" src="https://github.com/user-attachments/assets/c001637d-7fae-480f-b5e0-5c35ec7b481c" />



## 🤖 AI-Assisted Development – Code0

Code0, the VS Code AI development extension recommended by Frigga Cloud Labs, was used as part of the development workflow.

The following section documents specific Code0-assisted development activities, independent verification, and outcomes.

**Development Activity 1: To be documented**

- Task performed:
- How Code0 helped:
- Independent verification:
- Final outcome:

**Development Activity 2: To be documented**

- Task performed:
- How Code0 helped:
- Independent verification:
- Final outcome:

**Development Activity 3: To be documented**

- Task performed:
- How Code0 helped:
- Independent verification:
- Final outcome:

**Additional activities (if applicable):**

**Development Activity 4:**

- Task performed:
- How Code0 helped:
- Independent verification:
- Final outcome:

**Development Activity 5:**

- Task performed:
- How Code0 helped:
- Independent verification:
- Final outcome:

*Note: These activities must describe actual Code0 usage during development. The assistance received, independent verification, and outcomes should be documented accurately.*

## 🚀 Future Enhancements

- User authentication and authorization.
- Interview scheduling and reminders.
- Email notifications for interview updates.
- Advanced application analytics.
- Resume and document management.

## 👨‍💻 Developer

**Krishna Chivukula**

GitHub: https://github.com/Krishna3334

## 📂 Repository

GitHub Repository: https://github.com/Krishna3334/CareerTrack

---

**CareerTrack – Simplifying Job Application Management for Students.**
