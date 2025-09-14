import { db } from '../db/db';
import type { Task } from '../types/task';

// Sample tasks specifically designed for a student time management app
// These tasks cover different subjects, priorities, statuses and timeframes

const sampleTasks: Omit<Task, 'id'>[] = [
  // PENDING TASKS - UPCOMING DEADLINES
  
  // High priority upcoming assignments
  {
    title: "Machine Learning Final Project",
    description: "Implement and train a neural network model for image classification. Submit code and report.",
    status: "pending",
    priority: "high",
    dueDate: new Date(Date.now() + 5 * 24 * 3600 * 1000), // 5 days from now
    category: "Computer Science",
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000), // Created 10 days ago
    estimatedTime: 480 // 8 hours in minutes
  },
  {
    title: "Economics Research Paper",
    description: "Complete 3000-word research paper on global supply chain disruptions.",
    status: "pending",
    priority: "high",
    dueDate: new Date(Date.now() + 3 * 24 * 3600 * 1000), // 3 days from now
    category: "Economics",
    createdAt: new Date(Date.now() - 14 * 24 * 3600 * 1000), // Created 2 weeks ago
    estimatedTime: 360 // 6 hours in minutes
  },
  {
    title: "Group Presentation Preparation",
    description: "Prepare slides and talking points for the marketing strategy presentation.",
    status: "pending",
    priority: "urgent",
    dueDate: new Date(Date.now() + 36 * 3600 * 1000), // 36 hours from now
    category: "Marketing",
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000), // Created 5 days ago
    estimatedTime: 240 // 4 hours in minutes
  },
  
  // Medium priority upcoming work
  {
    title: "Database Design Assignment",
    description: "Create ERD and implement database schema for online store project.",
    status: "pending",
    priority: "medium",
    dueDate: new Date(Date.now() + 7 * 24 * 3600 * 1000), // 7 days from now
    category: "Computer Science",
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000), // Created 3 days ago
    estimatedTime: 180 // 3 hours in minutes
  },
  {
    title: "Weekly Math Problem Set",
    description: "Solve all problems from Chapter 7 in the calculus textbook.",
    status: "pending",
    priority: "medium",
    dueDate: new Date(Date.now() + 4 * 24 * 3600 * 1000), // 4 days from now
    category: "Mathematics",
    createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000), // Created 2 days ago
    estimatedTime: 120 // 2 hours in minutes
  },
  
  // Low priority upcoming tasks
  {
    title: "Review Biology Lecture Notes",
    description: "Go through notes from the past two weeks and create summary cards.",
    status: "pending",
    priority: "low",
    dueDate: new Date(Date.now() + 10 * 24 * 3600 * 1000), // 10 days from now
    category: "Biology",
    createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000), // Created yesterday
    estimatedTime: 60 // 1 hour in minutes
  },
  {
    title: "Update LinkedIn Profile",
    description: "Update profile with new skills and recent projects.",
    status: "pending",
    priority: "low",
    dueDate: new Date(Date.now() + 14 * 24 * 3600 * 1000), // 14 days from now
    category: "Career",
    createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000), // Created 2 days ago
    estimatedTime: 30 // 30 minutes
  },
  
  // IN-PROGRESS TASKS
  
  {
    title: "UI/UX Design Project",
    description: "Create wireframes and prototype for a mobile banking app.",
    status: "in-progress",
    priority: "high",
    dueDate: new Date(Date.now() + 6 * 24 * 3600 * 1000), // 6 days from now
    category: "Design",
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000), // Created a week ago
    estimatedTime: 360 // 6 hours in minutes
  },
  {
    title: "Physics Lab Report",
    description: "Write up the results from the wave interference experiment.",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 2 * 24 * 3600 * 1000), // 2 days from now
    category: "Physics",
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000), // Created 4 days ago
    estimatedTime: 180 // 3 hours in minutes
  },
  {
    title: "Literature Review for Thesis",
    description: "Research and summarize 15 academic papers related to my thesis topic.",
    status: "in-progress",
    priority: "high",
    dueDate: new Date(Date.now() + 9 * 24 * 3600 * 1000), // 9 days from now
    category: "Research",
    createdAt: new Date(Date.now() - 20 * 24 * 3600 * 1000), // Created 20 days ago
    estimatedTime: 540 // 9 hours in minutes
  },
  {
    title: "Learn React Hooks",
    description: "Complete online tutorial on React Hooks and build a sample application.",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 12 * 24 * 3600 * 1000), // 12 days from now
    category: "Self-learning",
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000), // Created 5 days ago
    estimatedTime: 300 // 5 hours in minutes
  },
  
  // OVERDUE TASKS
  
  {
    title: "History Essay Draft",
    description: "Write first draft of the essay on Industrial Revolution impacts.",
    status: "overdue",
    priority: "high",
    dueDate: new Date(Date.now() - 2 * 24 * 3600 * 1000), // 2 days ago
    category: "History",
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000), // Created 10 days ago
    estimatedTime: 240 // 4 hours in minutes
  },
  {
    title: "Submit Research Internship Application",
    description: "Complete application form and prepare CV for summer research position.",
    status: "overdue",
    priority: "urgent",
    dueDate: new Date(Date.now() - 1 * 24 * 3600 * 1000), // 1 day ago
    category: "Career",
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000), // Created 7 days ago
    estimatedTime: 90 // 1.5 hours in minutes
  },
  {
    title: "Programming Quiz Preparation",
    description: "Solve practice problems for upcoming data structures quiz.",
    status: "overdue",
    priority: "medium",
    dueDate: new Date(Date.now() - 3 * 24 * 3600 * 1000), // 3 days ago
    category: "Computer Science",
    createdAt: new Date(Date.now() - 6 * 24 * 3600 * 1000), // Created 6 days ago
    estimatedTime: 120 // 2 hours in minutes
  },
  
  // COMPLETED TASKS (with actual time and completion date)
  
  {
    title: "Prepare for Statistics Quiz",
    description: "Review chapters 4-6 and practice sample problems.",
    status: "completed",
    priority: "high",
    dueDate: new Date(Date.now() - 5 * 24 * 3600 * 1000), // Due 5 days ago
    category: "Statistics",
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000), // Created 10 days ago
    estimatedTime: 180, // 3 hours in minutes
    actualTime: 210, // 3.5 hours in minutes
    completedAt: new Date(Date.now() - 6 * 24 * 3600 * 1000) // Completed 6 days ago
  },
  {
    title: "English Literature Essay",
    description: "Write 2000-word analysis of character development in Jane Austen novels.",
    status: "completed",
    priority: "medium",
    dueDate: new Date(Date.now() - 7 * 24 * 3600 * 1000), // Due 7 days ago
    category: "English",
    createdAt: new Date(Date.now() - 14 * 24 * 3600 * 1000), // Created 14 days ago
    estimatedTime: 300, // 5 hours in minutes
    actualTime: 270, // 4.5 hours in minutes (under estimated)
    completedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000) // Completed 8 days ago
  },
  {
    title: "Web Development Assignment",
    description: "Create a responsive website for a fictitious restaurant.",
    status: "completed",
    priority: "high",
    dueDate: new Date(Date.now() - 10 * 24 * 3600 * 1000), // Due 10 days ago
    category: "Computer Science",
    createdAt: new Date(Date.now() - 20 * 24 * 3600 * 1000), // Created 20 days ago
    estimatedTime: 360, // 6 hours in minutes
    actualTime: 420, // 7 hours in minutes (over estimated)
    completedAt: new Date(Date.now() - 11 * 24 * 3600 * 1000) // Completed 11 days ago
  },
  {
    title: "Chemistry Lab Report",
    description: "Analyze results from the titration experiment and write formal lab report.",
    status: "completed",
    priority: "medium",
    dueDate: new Date(Date.now() - 14 * 24 * 3600 * 1000), // Due 14 days ago
    category: "Chemistry",
    createdAt: new Date(Date.now() - 21 * 24 * 3600 * 1000), // Created 21 days ago
    estimatedTime: 240, // 4 hours in minutes
    actualTime: 180, // 3 hours in minutes (under estimated)
    completedAt: new Date(Date.now() - 15 * 24 * 3600 * 1000) // Completed 15 days ago
  },
  {
    title: "Graphic Design Project",
    description: "Create a poster for the university's tech conference.",
    status: "completed",
    priority: "low",
    dueDate: new Date(Date.now() - 20 * 24 * 3600 * 1000), // Due 20 days ago
    category: "Design",
    createdAt: new Date(Date.now() - 30 * 24 * 3600 * 1000), // Created 30 days ago
    estimatedTime: 120, // 2 hours in minutes
    actualTime: 150, // 2.5 hours in minutes (over estimated)
    completedAt: new Date(Date.now() - 19 * 24 * 3600 * 1000) // Completed 19 days ago
  },
  
  // MORE VARIETY
  
  // Study tasks
  {
    title: "Midterm Exam Preparation - Psychology",
    description: "Review chapters 1-7, focus on developmental theories and research methods.",
    status: "pending",
    priority: "urgent",
    dueDate: new Date(Date.now() + 2 * 24 * 3600 * 1000), // 2 days from now
    category: "Psychology",
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000), // Created 7 days ago
    estimatedTime: 480 // 8 hours in minutes
  },
  {
    title: "Study Group - Organic Chemistry",
    description: "Prepare problems to discuss with study group on reaction mechanisms.",
    status: "pending",
    priority: "medium",
    dueDate: new Date(Date.now() + 2 * 24 * 3600 * 1000), // 2 days from now
    category: "Chemistry",
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000), // Created 4 days ago
    estimatedTime: 120 // 2 hours in minutes
  },
  
  // Project tasks
  {
    title: "Senior Capstone Project - Phase 1",
    description: "Complete project proposal and initial research for senior project.",
    status: "in-progress",
    priority: "high",
    dueDate: new Date(Date.now() + 14 * 24 * 3600 * 1000), // 14 days from now
    category: "Projects",
    createdAt: new Date(Date.now() - 30 * 24 * 3600 * 1000), // Created 30 days ago
    estimatedTime: 600 // 10 hours in minutes
  },
  {
    title: "Mobile App Prototype",
    description: "Develop initial prototype for the student wellness app project.",
    status: "completed",
    priority: "high",
    dueDate: new Date(Date.now() - 25 * 24 * 3600 * 1000), // Due 25 days ago
    category: "Computer Science",
    createdAt: new Date(Date.now() - 35 * 24 * 3600 * 1000), // Created 35 days ago
    estimatedTime: 420, // 7 hours in minutes
    actualTime: 390, // 6.5 hours in minutes
    completedAt: new Date(Date.now() - 26 * 24 * 3600 * 1000) // Completed 26 days ago
  },
  
  // Extracurricular tasks
  {
    title: "Student Council Meeting Preparation",
    description: "Prepare agenda and supporting materials for upcoming meeting.",
    status: "pending",
    priority: "medium",
    dueDate: new Date(Date.now() + 1 * 24 * 3600 * 1000), // 1 day from now
    category: "Extracurricular",
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000), // Created 3 days ago
    estimatedTime: 60 // 1 hour in minutes
  },
  {
    title: "Volunteer Work - Community Outreach",
    description: "Organize teaching materials for weekend community outreach program.",
    status: "pending",
    priority: "low",
    dueDate: new Date(Date.now() + 4 * 24 * 3600 * 1000), // 4 days from now
    category: "Volunteer",
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000), // Created 10 days ago
    estimatedTime: 120 // 2 hours in minutes
  },
  {
    title: "Club Fundraiser Planning",
    description: "Coordinate with team to plan the programming club's annual fundraiser.",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 21 * 24 * 3600 * 1000), // 21 days from now
    category: "Extracurricular",
    createdAt: new Date(Date.now() - 14 * 24 * 3600 * 1000), // Created 14 days ago
    estimatedTime: 180 // 3 hours in minutes
  },
  
  // Life management tasks
  {
    title: "Scholarship Application",
    description: "Complete application forms and essay for engineering scholarship.",
    status: "completed",
    priority: "urgent",
    dueDate: new Date(Date.now() - 8 * 24 * 3600 * 1000), // Due 8 days ago
    category: "Finance",
    createdAt: new Date(Date.now() - 20 * 24 * 3600 * 1000), // Created 20 days ago
    estimatedTime: 180, // 3 hours in minutes
    actualTime: 240, // 4 hours in minutes
    completedAt: new Date(Date.now() - 9 * 24 * 3600 * 1000) // Completed 9 days ago
  },
  {
    title: "Summer Internship Search",
    description: "Research and apply to at least 5 summer internship positions.",
    status: "pending",
    priority: "high",
    dueDate: new Date(Date.now() + 30 * 24 * 3600 * 1000), // 30 days from now
    category: "Career",
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000), // Created 5 days ago
    estimatedTime: 300 // 5 hours in minutes
  },
  {
    title: "Apartment Hunting",
    description: "Research and visit potential apartments for next semester.",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 45 * 24 * 3600 * 1000), // 45 days from now
    category: "Personal",
    createdAt: new Date(Date.now() - 15 * 24 * 3600 * 1000), // Created 15 days ago
    estimatedTime: 420 // 7 hours in minutes
  }
];

// Function to add all sample tasks to the database
export const addSampleTasks = async (): Promise<void> => {
  try {
    // First clear existing tasks
    await db.tasks.clear();
    console.log('Cleared existing tasks');
    
    // Add all sample tasks
    for (const task of sampleTasks) {
      await db.tasks.add(task);
    }
    
    console.log(`Successfully added ${sampleTasks.length} sample tasks`);
  } catch (error) {
    console.error('Error adding sample tasks:', error);
  }
};

// Export the sample tasks for direct access if needed
export { sampleTasks };
