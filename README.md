# React Quiz Application

A responsive, interactive quiz application built with React and styled with Tailwind CSS. The app features a question navigation system, visual progress tracking, and an automated scoring system.

## 🚀 Setup Instructions

To run this project locally on your machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   Navigate to the project directory:
   ```

Bash

cd <YOUR_PROJECT_FOLDER_NAME>
Install dependencies:

Bash

npm install
(Note: Ensure you have Node.js installed on your system)

Start the development server:

Bash

npm start
Open http://localhost:3000 to view it in your browser.

🛠 Tech Stack Used
Frontend Library: React.js (Hooks: useState, useEffect)

Styling: Tailwind CSS

Icons: Heroicons (SVG format)

Fonts: DM Serif Display (via Google Fonts)

Deployment: Vercel

✨ Key Features Implemented
Interactive Quiz Interface: Users can select answers and navigate between questions.

Visual Progress Bar: A segmented progress bar tracks the user's journey through the quiz.

Responsive Design: Fully responsive UI that adapts to mobile, tablet, and desktop screens.

Score Calculation: accurate scoring logic that tracks user inputs and calculates the final percentage.

Conditional Navigation: The "Next" button is disabled until an answer is selected to ensure data integrity.

Result Page: A polished summary screen displaying the final score with a "Start Again" option.

🧐 Assumptions Made
The quiz data is currently static and stored locally. In a real-world scenario, this would likely be fetched from an API.

The user is expected to complete the quiz in one sitting; refreshing the page resets the progress (no local storage persistence was implemented for this version).

The "Submit" button only appears on the final question to prevent premature submission.

⏱️ Time Spent on Assignment
Total Time: Approximately 9-11 hours.

Core Logic Implementation: 4 hours

UI/UX Design & Tailwind Styling: 5 hours

Refactoring & Documentation: 2 hour
