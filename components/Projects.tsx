
import React from 'react';
import Section from './Section';
import { PROJECTS_DATA, GITHUB_ICON, EXTERNAL_LINK_ICON } from '../constants';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="bg-dark-card p-6 rounded-lg border border-gray-800 flex flex-col h-full group transition-all duration-300 hover:-translate-y-2 hover:border-accent">
      <div className="flex-grow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-light-text group-hover:text-accent transition-colors duration-300">{project.title}</h3>
          <div className="flex items-center space-x-4">
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-accent transition-colors duration-300">
              {GITHUB_ICON}
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-accent transition-colors duration-300">
                {EXTERNAL_LINK_ICON}
              </a>
            )}
          </div>
        </div>
        <p className="text-medium-text mb-4">{project.description}</p>
      </div>
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map(tag => (
          <span key={tag} className="bg-gray-800 text-accent text-xs font-mono px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="featured-projects">
      {PROJECTS_DATA.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center text-medium-text text-lg">
          <p>My projects are currently being updated.</p>
          <p>Please check back soon!</p>
        </div>
      )}
    </Section>
  );
};

export default Projects;
