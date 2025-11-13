import React from 'react';
import Section from './Section';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="get-in-touch">
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="font-mono text-3xl font-bold text-light-text mb-4">
          What's Next?
        </h3>
        <p className="text-lg text-medium-text mb-8">
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open. I'll get back to you as soon as possible!
        </p>
        <a 
          href="mailto:tanguojing@example.com"
          className="inline-block bg-accent text-dark-bg font-bold py-4 px-8 rounded hover:bg-accent-hover transition-all duration-300 transform hover:-translate-y-1 text-lg"
        >
          Say Hello
        </a>
      </div>
    </Section>
  );
};

export default Contact;
