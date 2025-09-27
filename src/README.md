# AI-Powered Interview Assistant

## Overview
The AI-Powered Interview Assistant is a React application designed to facilitate the interview process for both interviewees and interviewers. It includes features such as chat interfaces, resume uploads, question generation, and data persistence.

## Features
- **Interviewee Chat Tab**: A dedicated space for candidates to interact with the system, answer questions, and receive feedback.
- **Interviewer Dashboard Tab**: A comprehensive dashboard for interviewers to manage candidates, view scores, and analyze interview performance.
- **Resume Upload**: Candidates can upload their resumes, which the system processes to extract relevant information.
- **Question Generation**: The application dynamically generates interview questions based on the candidate's role and difficulty level.
- **Data Persistence**: The application saves interview progress and candidate data locally for a seamless experience.

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd ai-interview-assistant
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
To start the application, run:
```
npm start
```
This will launch the application in your default web browser.

## Project Structure
```
ai-interview-assistant
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── ChatTab
│   │   ├── DashboardTab
│   │   ├── ResumeUpload
│   │   └── QuestionGenerator
│   ├── pages
│   │   ├── IntervieweeChat
│   │   └── InterviewerDashboard
│   ├── services
│   │   ├── api
│   │   └── persistence
│   ├── types
│   ├── App.tsx
│   ├── index.tsx
│   └── README.md
├── package.json
└── tsconfig.json
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.