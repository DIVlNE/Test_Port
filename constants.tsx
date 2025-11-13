import React from 'react';
import { Project, ExperienceItem, Skill } from './types';

export const GITHUB_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6.1 0-1.3-.5-2.4-1.3-3.2.1-.3.6-1.5-.1-3.2 0 0-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1c-.8 1.7-.2 2.9-.1 3.2-.8.8-1.3 1.9-1.3 3.2 0 4.6 2.7 5.8 5.5 6.1-.6.6-.6 1.2-.5 2V21"></path></svg>
);

export const LINKEDIN_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export const EXTERNAL_LINK_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);

export const SKILLS_DATA: { [key: string]: Skill[] } = {
  "Backend Development": [
    { name: "Python (Django, Flask)" },
    { name: "Node.js (Express)" },
    { name: "Go" },
    { name: "PostgreSQL" },
    { name: "MongoDB" },
    { name: "REST APIs" },
    { name: "Docker" },
  ],
  "Cloud & DevOps": [
    { name: "AWS (EC2, S3, RDS)" },
    { name: "GCP" },
    { name: "CI/CD (GitLab)" },
    { name: "Terraform" },
  ],
};

export const PROJECTS_DATA: Project[] = [
  {
    title: 'Scalable E-commerce API',
    description: 'A robust RESTful API for an e-commerce platform, featuring product management, user authentication, and order processing. Built with Go for high performance.',
    tags: ['Go', 'PostgreSQL', 'REST API', 'Docker', 'JWT'],
    repoUrl: 'https://github.com/DIVlNE',
    liveUrl: '#',
  },
  {
    title: 'Cloud Infrastructure Automation',
    description: 'Automated the deployment of a web application on AWS using Terraform. Implemented a CI/CD pipeline with GitLab for seamless integration and deployment.',
    tags: ['Terraform', 'AWS', 'CI/CD', 'GitLab', 'Docker'],
    repoUrl: 'https://github.com/DIVlNE',
  },
  {
    title: 'Real-time Chat Application Backend',
    description: 'A backend service for a real-time chat application using Node.js and WebSockets, enabling instant messaging and user presence features.',
    tags: ['Node.js', 'Express', 'WebSockets', 'MongoDB'],
    repoUrl: 'https://github.com/DIVlNE',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [];