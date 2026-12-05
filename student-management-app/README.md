# CampusDesk — Student Registration & Management App

A responsive React application for registering and managing student records.

## Features
- Register students with name, email, phone, course and academic year.
- Display student records in a responsive directory.
- Search across name, email, phone, course and year.
- Filter records by course.
- Edit existing student details.
- Delete records with a confirmation prompt.
- Form validation for required fields, valid email and 10-digit phone number.
- Browser localStorage persistence (records remain after refresh on the same browser).
- Responsive layout for desktop, tablet and mobile.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `student-management-app` folder in VS Code.
3. Open a terminal in that folder.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
```
The production-ready output is generated in the `dist` folder.

## Project structure
```text
student-management-app/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Notes
- The app uses sample student records on first launch.
- Data is stored in the browser's localStorage; it is not connected to a server or shared database.
- To reset the demo data, clear the browser localStorage key `campusdesk-students`.
