# CareerTrack – Student Job Application Tracker

CareerTrack is a MERN Stack web application designed to help students manage and track their job and internship applications in one centralized platform.

It allows users to organize application details, monitor recruitment progress, manage interview information, and view application statistics through a dashboard.

## 🚀 Features

- **Dashboard:** View total applications, Applied, Interview, Selected, and Rejected statistics.
- **Application Management:** Add, view, edit, and delete job applications.
- **Search and Filtering:** Search applications by company name, job role, or location. Filter by application status and job type.
- **Interview Tracking:** Add, view, edit, and delete interview records for applications.
- **Application Details:** View complete information about individual applications.
- **Pagination:** Navigate through application records.
- **MongoDB Integration:** Store and manage application information in MongoDB.
- **Responsive UI:** Organized layout with reusable React components.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Axios | Frontend API communication |
| React Router | Frontend navigation |
| Vite | Frontend development and build tool |
| CSS | Styling and responsive layouts |
| Code0 | AI-assisted development review |

## 🏗️ Project Architecture

CareerTrack follows the MERN stack architecture.

```text
CareerTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── dashboardController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── dashboardRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ApplicationTable.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatCard.jsx
│   │   ├── context/
│   │   │   └── ApplicationContext.jsx
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── AddApplication.jsx
│   │   │   ├── ApplicationDetails.jsx
│   │   │   ├── Applications.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditApplication.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

### Application Data Flow

1. The user interacts with the React frontend.
2. React components use the Application Context to manage application data and operations.
3. Axios sends HTTP requests to the Express backend.
4. Express routes direct requests to the appropriate controllers.
5. Controllers use Mongoose to interact with MongoDB.
6. MongoDB returns the requested data or operation result.
7. The backend sends a JSON response to the frontend.
8. React updates the interface based on the response.

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Krishna3334/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own connection string.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server will display the local frontend URL in the terminal.

The frontend API configuration currently uses:

```text
http://localhost:5000/api
```

Make sure the backend is running before using the application.

## 📸 Application Screenshots

Screenshots of the completed application are included below.

### 1. Dashboard

<img width="959" height="453" alt="Dashboard" src="https://github.com/user-attachments/assets/675d9e62-5c75-4bce-95b4-a268cad8f83b" />

### 2. Applications List

<img width="959" height="451" alt="Applications List" src="https://github.com/user-attachments/assets/7aa9d2fc-530d-4d3d-a87e-27e2394ac987" />

### 3. Add Application

<img width="951" height="452" alt="Add Application" src="https://github.com/user-attachments/assets/21ca0ea9-5c61-4e56-8e23-c8b1d3d933b6" />

### 4. Application Details

<img width="950" height="449" alt="Application Details" src="https://github.com/user-attachments/assets/7737a08a-51ce-4169-bc9c-c6e09bba672d" />

### 5. Edit Application

<img width="949" height="451" alt="Edit Application" src="https://github.com/user-attachments/assets/5a17b28f-60b5-4cf3-8569-5703fd226ad2" />

### 6. Search and Filtering

<img width="957" height="449" alt="Search and Filtering" src="https://github.com/user-attachments/assets/c001637d-7fae-480f-b5e0-5c35ec7b481c" />

## 🧪 Testing and Verification

The following application workflows were manually checked during development:

| Workflow | Verification |
|---|---|
| Add a job application | Verified |
| View application details | Verified |
| Edit application information | Verified |
| Delete an application | Verified |
| Search applications | Verified |
| Filter applications | Verified |
| Dashboard statistics | Verified |
| Interview tracking | Verified |
| MongoDB data persistence | Verified |

These are manual workflow checks, not a claim that automated unit or integration test suites were executed.

## 🤖 AI-Assisted Development Using Code0

Code0, a VS Code AI coding assistant, was used to support the review and understanding of the CareerTrack implementation.

The following activities were completed using Code0:

### Activity 1 – Project Architecture Analysis

**How Code0 helped:**
- Analysed the frontend and backend project structures.
- Explained the responsibilities of the main folders and files.
- Described how React, Express, Node.js, and MongoDB interact.
- Explained the application's overall data flow.

**Independent verification:**
- Reviewed the project structure and implementation in VS Code.
- Checked the main frontend and backend files against the analysis.

**Outcome:**
- Improved understanding of the application architecture and separation of responsibilities.

### Activity 2 – Backend API Analysis

**How Code0 helped:**
- Reviewed Express server configuration and API routes.
- Analysed application CRUD controller operations.
- Examined dashboard statistics and database interactions.
- Identified potential improvements involving validation, error handling, and API security.

**Independent verification:**
- Reviewed the backend routes, controllers, and Mongoose model.
- Compared the suggested improvements with the existing implementation.

**Outcome:**
- Gained a clearer understanding of backend API operations and identified areas for future improvement.

*Note: Code0 was used for post-development analysis and review. The original application implementation was not generated by Code0.*




**CareerTrack – Organize applications. Track progress. Manage your career journey.**
