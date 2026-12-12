# EDUCONNECT — PROJECT DOCUMENTATION

**DTS-HUYE CAMPUS**  
**WEB DEVELOPMENT FINAL PROJECT & PRACTICAL ASSIGNMENT**  
**Project title:** EduConnect — Student Learning Support and Study Planner  
**Student name:** [Write your full name]  
**Course technologies:** HTML5 | CSS3 | JavaScript | Git | GitHub | Vercel  
**Project type:** Individual project

---

## 1. TASK 1 — IDENTIFY A REAL-WORLD PROBLEM

### 1.1 What problem have you identified?
Students may find it difficult to locate and organize useful learning resources, revision guidance and study tasks because the information they use can be spread across different websites, notebooks and communication channels. This can waste study time and make it harder to plan independent revision.

### 1.2 Where does this problem exist?
This challenge can occur in schools, colleges and universities, including learning communities in Huye District and other parts of Rwanda where students use a mixture of printed notes, online platforms and messaging applications.

### 1.3 Who is affected?
- Secondary school students.
- College and university students.
- Learners studying independently.
- Students who need help organizing revision time and finding reliable starting points for learning.

### 1.4 What causes or contributes to the problem?
- Learning materials and links are shared through multiple channels.
- Students may not know which online learning platforms to start with.
- Some learners do not have a simple personal system for planning revision.
- Limited time-management and information-search skills can make the challenge worse.
- Internet access and availability of devices may differ between learners.

### 1.5 How is the problem currently being addressed?
Students commonly use class notes, textbooks, teacher guidance, peer study groups, search engines and individual educational websites. These approaches are useful, but the resources and study plans may remain separate rather than organized in one convenient starting point.

### 1.6 Evidence and validation note
This project presents a practical problem hypothesis based on common student learning experiences. It is not a formal survey and does not claim measured statistics. Before presenting the project as a fully researched community study, the student should speak to classmates or teachers and add genuine observations or survey results.

---

## 2. TASK 2 — BRAINSTORM AND PROPOSE A SOLUTION

### 2.1 What digital solution are you proposing?
EduConnect is a simple student-support website. It provides a searchable directory of selected online learning resources, study tips and a personal study planner.

### 2.2 How will the website help intended users?
- It gives students one starting page for selected learning links.
- Search and subject filters help users find resources more quickly.
- The planner helps learners write study tasks, set dates and track completion.
- Study tips encourage regular revision and better organization.
- The feedback form demonstrates how users can provide suggestions.

### 2.3 Main website features
1. Home page explaining the problem and proposed solution.
2. About page describing the project, intended users, objectives and limitations.
3. Study resources directory with keyword search and subject filtering.
4. Study planner with add, complete, delete and clear-completed actions.
5. Feedback form with client-side validation.
6. Responsive navigation and layout for phones and computers.

---

## 3. TASK 3 — DESIGN AND DEVELOP THE WEBSITE

### 3.1 HTML5 implementation
The project uses separate HTML pages and semantic elements including `header`, `nav`, `main`, `section`, `article`, `form` and `footer`. It includes headings, paragraphs, links, lists, form labels, inputs, buttons and images with alternative text.

### 3.2 CSS3 implementation
The stylesheet demonstrates:
- Consistent colour palette, typography and spacing.
- CSS selectors, hover effects, borders and backgrounds.
- Flexbox for navigation and content alignment.
- CSS Grid for resource cards and page layouts.
- Media queries for responsive layouts on smaller screens.
- Form and button styling.

### 3.3 JavaScript functionality
The project contains more than two meaningful JavaScript functions:

**Function 1: Resource search and filter**  
Users can enter a keyword and select a subject. JavaScript displays only matching resource cards and updates the result count.

**Function 2: Study planner**  
Users can add a task and date, mark tasks as complete, delete tasks and clear completed tasks. The tasks are saved in browser `localStorage`, so they remain after refreshing the same browser.

**Function 3: Feedback form validation**  
JavaScript checks that the name is valid, the email follows a basic email format and the message contains at least ten characters. It then displays a success or error message.

**Function 4: Mobile navigation**  
The menu button opens and closes the navigation on small screens.

---

## 4. PROJECT ORGANIZATION

```text
EduConnect/
│
├── index.html
├── about.html
├── resources.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── logo.svg
├── README.md
└── PROJECT_DOCUMENTATION.md
```

HTML, CSS, JavaScript and image assets are separated into meaningful files and folders. Internal navigation uses relative paths.

---

## 5. GITHUB VERSION CONTROL PLAN

Create a GitHub repository named `EduConnect`. Commit the project progressively. Suggested commit sequence:

1. `Initial project setup and documentation`
2. `Create semantic homepage structure`
3. `Add resource directory and project information`
4. `Style pages and make layout responsive`
5. `Implement resource search and filtering`
6. `Add browser-based study planner`
7. `Add feedback form validation`
8. `Final testing and deployment preparation`

The GitHub repository should contain all source files, not only screenshots or the deployed link. Make commits as you complete the work; do not claim commits were made unless you actually made them.

---

## 6. VERCEL DEPLOYMENT PLAN

1. Push the complete project to GitHub.
2. Sign in to Vercel and connect the GitHub account.
3. Import the `EduConnect` repository.
4. Select the appropriate static project configuration (Other framework preset, if prompted).
5. Deploy the website.
6. Open the generated public URL.
7. Test all navigation links, resource filters, planner actions and form validation.

**GitHub repository URL:** [Paste your repository URL after creating it]  
**Vercel website URL:** [Paste your deployed website URL after deployment]

---

## 7. TESTING CHECKLIST

- [ ] Home page opens successfully.
- [ ] About page opens successfully.
- [ ] Resources page opens successfully.
- [ ] Navigation works on desktop and mobile.
- [ ] Searching for a resource filters the cards.
- [ ] Selecting a subject filters the cards.
- [ ] A no-results message appears when nothing matches.
- [ ] A study task can be added.
- [ ] A task can be marked complete and deleted.
- [ ] Study tasks remain after refreshing the same browser.
- [ ] Completed tasks can be cleared.
- [ ] Feedback form rejects invalid or incomplete entries.
- [ ] Feedback form displays a confirmation for valid entries.
- [ ] Website is checked on both computer and phone screen sizes.
- [ ] GitHub repository contains all project source files.
- [ ] Vercel public deployment link works.

---

## 8. CONCLUSION

EduConnect demonstrates how a simple website can respond to a student learning challenge. By combining a searchable resource directory, a personal study planner and study guidance, the project aims to make it easier for learners to begin finding support and organizing revision. The prototype demonstrates practical HTML5, CSS3 and JavaScript skills and can be improved in the future through feedback from actual students and teachers.
