
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 md:p-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">About G-Store</h1>
      <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300">
        <p>
          Welcome to G-Store, your premier destination for the latest and greatest in futuristic technology. We are passionate about innovation and dedicated to bringing you the gadgets that will shape tomorrow, today.
        </p>
        <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 pt-4">Our Mission</h2>
        <p>
          Our mission is to make cutting-edge technology accessible to everyone. We believe that technology should empower and inspire, and we meticulously curate our collection to ensure every product we offer meets the highest standards of quality, performance, and design.
        </p>
        <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 pt-4">Our Vision</h2>
        <p>
          We envision a world where technology seamlessly integrates with daily life, enhancing creativity, productivity, and connection. G-Store aims to be at the forefront of this evolution, constantly exploring new frontiers and delivering products that not only meet but anticipate the needs of our customers.
        </p>
      </div>
    </div>
  );
};

export default About;
