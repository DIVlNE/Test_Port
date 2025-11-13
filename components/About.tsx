
import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="about-me">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3 text-lg text-medium-text space-y-4">
          <p>
            Hello! I'm a Backend Developer with 2 years of hands-on experience in building and maintaining scalable and efficient web applications.
          </p>
          <p>
            My expertise lies in Python and Go, along with a strong understanding of database management and cloud infrastructure. I am passionate about writing clean, maintainable code and solving complex problems.
          </p>
          <p>
            I'm always eager to learn new technologies and improve my skills to deliver high-quality software solutions.
          </p>
        </div>
        <div className="md:col-span-2 flex justify-center md:justify-end">
          <div className="w-64 h-64 rounded-full bg-dark-card border-2 border-accent overflow-hidden group">
             <img 
               src="https://picsum.photos/300/300" 
               alt="Tan Guo Jing" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
             />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
