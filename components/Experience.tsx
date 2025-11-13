
import React from 'react';
import Section from './Section';
import { EXPERIENCE_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="work-experience">
      <div className="relative border-l-2 border-dark-card ml-4">
        {EXPERIENCE_DATA.map((item, index) => (
          <div key={index} className="mb-12 pl-12 relative">
            <div className="absolute -left-[11px] top-1 w-5 h-5 bg-accent rounded-full border-4 border-dark-bg"></div>
            <p className="text-sm font-mono text-medium-text">{item.period}</p>
            <h3 className="text-xl font-bold text-light-text mt-1">{item.role}</h3>
            <h4 className="text-lg font-semibold text-accent mb-4">{item.company}</h4>
            <ul className="space-y-2 text-medium-text list-disc list-inside">
              {item.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
   