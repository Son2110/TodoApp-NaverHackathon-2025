[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)
# To-Do App – Preliminary Assignment Submission
⚠️ Please complete **all sections marked with the ✍️ icon** — these are required for your submission.

👀 Please Check ASSIGNMENT.md file in this repository for assignment requirements.

## 🚀 Project Setup & Usage
**How to install and run your project:**  
✍️  
Example (replace with your actual steps)  
- `npm install`  
- `npm run dev`

## 🔗 Deployed Web URL or APK file
✍️ https://todoapplyhoangson.netlify.app/


## 🎥 Demo Video
**Demo video link (≤ 2 minutes):**  
📌 **Video Upload Guideline:** when uploading your demo video to YouTube, please set the visibility to **Unlisted**.  
- “Unlisted” videos can only be viewed by users who have the link.  
- The video will not appear in search results or on your channel.  
- Share the link in your README so mentors can access it.  

✍️ https://youtu.be/Y0xinPModcU


## 💻 Project Introduction

### a. Overview

✍️ StudyTime is a comprehensive task management application specifically designed for university students. It helps students organize their academic and personal tasks, track deadlines, analyze their productivity patterns, and optimize their time management. The application provides an intuitive interface with multiple views and smart analytics to help students understand their work habits and improve their academic performance.

### b. Key Features & Function Manual

✍️ 
1. Task Management:

    - Create, edit, delete, and mark tasks as complete
    - Set task priorities (low, medium, high, urgent)
    - Assign categories to tasks (Study, Work, Project, Personal, etc.)
    - Estimate completion time and track actual time spent
    - Set due dates with automatic status updates (pending, in-progress, completed, overdue)

2. Multiple Views:

    - List View: Filter and sort tasks by various criteria (status, priority, category)
    - Calendar View: Visualize tasks in a monthly calendar format
    - Analytics View: Detailed productivity insights and statistics

3. Search & Filter System:

    - Search tasks by title
    - Filter by status, priority, category, or date range
    - Sort tasks by due date, priority, or title

4. Productivity Analytics:

    - Task completion rate
    - Time estimation accuracy
    - Procrastination index
    - Most productive time of day
    - Best day of the week for task completion
    - Category distribution analysis

### c. Unique Features (What’s special about this app?) 

✍️ 
1. Procrastination Index: The app calculates a "procrastination index" based on how close to deadlines tasks are typically completed, helping students understand their work patterns.

2. Time Estimation Tracking: Students can compare their estimated task completion times against actual times, developing better time management skills through data-driven insights.

3. Productivity Score: A comprehensive productivity score combines completion rate, time efficiency, and procrastination metrics to give students an overall performance indicator.

### d. Technology Stack and Implementation Methods

✍️ 
1. Frontend Framework:
   - React 19 with TypeScript for type safety and component-based architecture
   - Vite for fast development and optimized builds

2. State Management:
   - Zustand for lightweight global state management
   - React Context API for feature-specific state

3. Styling:
   - TailwindCSS for responsive, utility-first styling
   - Custom components with consistent design system

4. Data Persistence:
   - Dexie.js for IndexedDB interaction
   - Client-side database with robust querying capabilities

### e. Service Architecture & Database structure (when used)

✍️ 
1. Service Architecture
  * Presentation Layer:
    - React components organized by feature/domain
    - Pages for major views (ListView, CalendarView, AnalyticsView)
    - Reusable UI components (Button, TaskCard, Modal, etc.)
   
  * State Management Layer:
    - Zustand store for global task state
    - Context providers for feature-specific state (TaskContext, NotificationContext)
    - Local component state for UI interactions

  * Data Access Layer:
    - Dexie.js for IndexedDB interactions
    - Custom utilities for data filtering, sorting, and transformations

  * Service Layer:
    - Task utilities for business logic operations
    - Date formatting and calculations
    - Analytics computation services
  
2. Database Structure: Using IndexedDB through Dexie.js


## 🧠 Reflection

### a. If you had more time, what would you expand?

✍️ 
- Voice Assistant: Allow students to add or update tasks via voice commands, with AI understanding natural language instructions.
- Backend with mail service: Enable the system to send emails to notify students about tasks based on estimated completion times. For example, a student creates a task and assigns an estimated time of 60 minutes and a deadline of 4 pm. So the system will auto-send mail to the student at 3 pm so that the student can finish the task on time.

### b. If you integrate AI APIs more for your app, what would you do?

✍️ AI Study Buddy: Implement a conversational AI that can answer questions about assignments, suggest resources, or provide motivation during study sessions.



## ✅ Checklist
- [✅] Code runs without errors  
- [✅] All required features implemented (add/edit/delete/complete tasks)  
- [✅] All ✍️ sections are filled  
