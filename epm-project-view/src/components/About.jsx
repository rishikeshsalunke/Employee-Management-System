import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto my-12 px-6">
      <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-2xl p-10">
        <h2 className="text-5xl font-extrabold text-center text-emerald-400 mb-8">🚀 About This Project</h2>
        
        <p className="text-2xl mb-4 text-gray-200">
          This is a <span className="text-emerald-400 font-semibold">full-stack Employee Management System</span> built to help manage employee records easily and efficiently.
        </p>

        <p className="text-2xl mb-4 text-gray-200">
          Built using modern technologies:
        </p>

        <ul className="list-disc list-inside text-2xl mb-6 text-emerald-300 space-y-2">
          <li>⚙️ <span className="text-white">Backend:</span> Java + Spring Boot, REST APIs</li>
          <li>🎨 <span className="text-white">Frontend:</span> Java Script, React.js, HTML, CSS, Tailwind CSS</li>
          <li>🛢️ <span className="text-white">Database:</span> MySQL</li>
        </ul>

        <p className="text-2xl mb-4 text-gray-200">
          ✏️ <span className="text-emerald-400 font-semibold">Features:</span> Add, edit, delete, and view employee details in an interactive and responsive UI.
        </p>

        <p className="text-2xl mb-4 text-gray-200">
          🎯 <span className="text-emerald-400 font-semibold">Purpose:</span> Built as a learning project to master full-stack development, understand CRUD operations, and design clean, modern interfaces.
        </p>

        <p className="text-2xl text-gray-200">
          🧑‍💻 <span className="text-emerald-400 font-semibold">Developed by:</span> <span className="text-emerald-300">Rishikesh Salunke</span>
        </p>
      </div>
    </div>
  );
};

export default About;
