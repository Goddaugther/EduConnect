# EduConnect

**DTS-HUYE CAMPUS — Web Development Final Project (2026)**  
**Theme:** Identify a Problem. Think of a Solution. Build It. Share It.

## Project overview
EduConnect is a front-end student-support prototype. It responds to the challenge that study resources and revision guidance can be scattered across different channels, making them harder to find and organize.

The website brings together:
- A searchable and filterable directory of external learning resources.
- A personal study planner that stores tasks in the browser with `localStorage`.
- A feedback form with client-side validation and a confirmation message.
- Study tips and an explanation of the problem, users, solution and limitations.

## Technologies
- HTML5 semantic elements
- CSS3, Flexbox, CSS Grid and responsive media queries
- Vanilla JavaScript
- Git and GitHub for version control
- Vercel for deployment

## Folder structure
```text
EduConnect/
├── index.html
├── about.html
├── resources.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── logo.svg
├── PROJECT_DOCUMENTATION.md
└── README.md
```

## Run locally
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Test resource search/filter, add a study task, mark it complete, refresh the page, and test feedback validation.

## JavaScript functionality
1. **Resource search and filtering:** users can search by keyword and filter by subject.
2. **Study planner:** users can add, complete, delete and clear completed tasks. Tasks persist in the same browser through `localStorage`.
3. **Feedback form validation:** checks the name, email format and message length, then displays a confirmation.
4. **Mobile navigation:** shows and hides the navigation menu on small screens.

## Important limitations
- This is a front-end prototype; it has no server, user accounts or central database.
- Planner tasks are stored only in the current browser/device.
- The feedback form does not transmit or store messages.
- Learning links lead to external websites whose content and availability are outside this project's control.
- An internet connection is needed for remote images, fonts and external resources.

## Deployment with Vercel
1. Push the complete source folder to a GitHub repository.
2. Sign in to Vercel and import that repository.
3. For this static HTML project, select **Other** as the framework preset if asked.
4. Leave Build Command and Output Directory empty/default unless Vercel requests otherwise.
5. Deploy, then open the generated public URL and test every page and feature.

## Suggested Git commit milestones
- `Initial project setup and documentation`
- `Create semantic homepage structure`
- `Add resource directory and project information`
- `Style pages and make layout responsive`
- `Implement resource search and filtering`
- `Add browser-based study planner`
- `Add feedback form validation`
- `Final testing and deployment preparation`

## Author
Student: **[Write your full name here]**  
Campus: DTS-Huye Campus  
Project: Individual Web Development Final Project
