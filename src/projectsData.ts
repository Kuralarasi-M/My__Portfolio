import P1 from "./assets/image/P1.png";
import P2 from "./assets/image/P2.png";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  image?: string;
  previewDomain?: string;
  tech: string[];
  overview: string;
  problemSolved: string;
  keyFeatures: string[];
  contribution: string;
  implementationDetails: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "nest-mind-learning",
    title: "Nest Mind Learning",
    category: "English Learning Application",
    shortDescription:
      "English learning platform with vocabulary practice, quizzes, word games, badges, and a leaderboard.",
    previewDomain: "nestmindlearning.vercel.app",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      ".NET 8",
      "ASP.NET Core",
      "MediatR",
      "EF Core",
      "PostgreSQL",
      "JWT",
      "Firebase",
    ],
    overview:
      "An interactive English learning web application built with React, TypeScript, and .NET 8.",
    problemSolved:
      "Helps learners build English vocabulary and skills through interactive quizzes, word games, and gamified progress tracking.",
    keyFeatures: [
      "Vocabulary practice and interactive quizzes",
      "Word games, achievement badges, and leaderboard",
      "ASP.NET Core REST APIs with Firebase Cloud Messaging notifications",
    ],
    contribution:
      "Built the React + TypeScript frontend, developed ASP.NET Core REST APIs, and integrated Firebase Cloud Messaging for notifications.",
    implementationDetails:
      "Built with React, TypeScript, Tailwind CSS, .NET 8, ASP.NET Core Web API, MediatR, EF Core, PostgreSQL, JWT, and Firebase.",
    liveUrl: "https://nestmindlearning.vercel.app",
  },
  {
    id: "todo-application",
    title: "Full-Stack To-Do Application",
    category: "Task Management App",
    shortDescription:
      "CRUD-based task management application where users can add, edit, delete, and track daily tasks.",
    image: P2,
    tech: ["React", "ASP.NET Core Web API", "C#", "SQL Server"],
    overview:
      "A full-stack task management web application connecting a React frontend with an ASP.NET Core Web API and SQL Server.",
    problemSolved:
      "Helps users organize, update, and track daily tasks with persistent server-side storage.",
    keyFeatures: [
      "Create, edit, and delete daily tasks",
      "Mark tasks as completed or pending",
      "Persistent task storage in SQL Server",
    ],
    contribution:
      "Developed the React UI, RESTful ASP.NET Core Web API endpoints in C#, and SQL Server data persistence.",
    implementationDetails:
      "Uses structured CRUD API endpoints in ASP.NET Core Web API backed by SQL Server to store and manage task records.",
  },
  {
    id: "ecommerce-website",
    title: "E-Commerce Website",
    category: "Online Shopping App",
    shortDescription:
      "Online shopping application with product listing and shopping cart functionality backed by JSON Server.",
    image: P1,
    tech: ["React", "JSON Server"],
    overview:
      "A responsive e-commerce web application built with React and JSON Server for browsing products and managing a shopping cart.",
    problemSolved:
      "Provides a clean storefront experience where users can browse available items and manage cart selections.",
    keyFeatures: [
      "Product listing and detail display",
      "Interactive shopping cart functionality",
      "Product data served via JSON Server",
    ],
    contribution:
      "Built the React components for product browsing and cart management and integrated JSON Server for product data.",
    implementationDetails:
      "Uses React state and component composition paired with JSON Server as a lightweight REST backend for product catalog data.",
  },
];
