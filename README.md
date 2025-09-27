# AI-Powered Interview Assistant

This project is an AI-powered interview assistant designed to facilitate the interview process for both interviewees and interviewers. It includes features for chat interactions, resume uploads, question generation, and data persistence.

## Features

- **Interviewee Chat Tab**: A dedicated interface for candidates to interact with interview questions and provide answers in real-time.
- **Interviewer Dashboard Tab**: A comprehensive dashboard for interviewers to view candidate information, scores, and summaries.
- **Resume Upload**: Candidates can upload their resumes, which will extract relevant information such as Name, Email, and Phone.
- **Question Generation**: The application dynamically generates interview questions based on the candidate's role and difficulty level.
- **Data Persistence**: The application manages local data persistence to save and retrieve interview progress and candidate data.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation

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

### Running the Application

To start the application in development mode, run:
```
npm start
```

The application will be available at `http://localhost:3000`.

### Building for Production

To create a production build, run:
```
npm run build
```

The build artifacts will be stored in the `build` directory.

## Usage

- Navigate to the Interviewee Chat tab to start the interview process.
- Interviewers can access the Dashboard tab to review candidate performance and scores.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.