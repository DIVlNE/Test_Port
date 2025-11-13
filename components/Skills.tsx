
import React from 'react';
import Section from './Section';
import { SKILLS_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="my-toolkit">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(SKILLS_DATA).map(([category, skills]) => (
          <div key={category} className="bg-dark-card p-6 rounded-lg border border-gray-800">
            <h3 className="text-xl font-bold text-accent mb-4">{category}</h3>
            <ul className="space-y-2">
              {skills.map((skill) => (
                <li key={skill.name} className="flex items-center">
                  <span className="text-accent mr-2">▹</span>
                  <span className="text-medium-text">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
   