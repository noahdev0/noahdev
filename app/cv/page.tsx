"use client";
import { Printer } from "lucide-react";
import React from "react";

const Page = () => {
  const handlePrint = () => {
    window.print();
  };
  return (
    <div className="p-10 max-w-4xl mx-auto text-gray-800 bg-white">
      <div className="fixed bottom-4 right-4 flex gap-2 print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-lg transition-colors"
        >
          <Printer size={20} />
          <span>Save as PDF</span>
        </button>
      </div>
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Nouh Benzina</h1>
        <p className="font-semibold text-xl">Full-Stack Web Developer</p>
      </header>

      {/* Contact Info */}
      <div className="flex justify-center gap-4 flex-wrap mb-8 text-blue-600">
        <a href="mailto:nouhbenzina@gmail.com" className="hover:text-blue-800">
          nouhbenzina@gmail.com
        </a>
        <span>|</span>
        <a
          href="https://linkedin.com/in/nouh-ben-zina"
          className="hover:text-blue-800"
        >
          LinkedIn
        </a>
        <span>|</span>
        <a href="https://github.com/noahdev0" className="hover:text-blue-800">
          GitHub
        </a>
        <span>|</span>
        <a href="https://noahdev0.me" className="hover:text-blue-800">
          Portfolio
        </a>
        <span>|</span>
        <span>+213 783 370 524</span>
      </div>

      {/* Summary */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
          Professional Summary
        </h2>
        <p>
          Accomplished Full-Stack Web Developer with expertise in modern
          JavaScript frameworks and a proven track record of delivering
          high-performance web applications. Specialized in Next.js, React, and
          Node.js ecosystems, with strong experience in both SQL and NoSQL
          databases.
        </p>
      </section>

      {/* Experience */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
          Professional Experience
        </h2>

        {/* Foorweb */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-semibold">
              Next.js Developer | Foorweb
            </h3>
            <span className="text-gray-600">June 2023 - April 2024</span>
          </div>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Spearheaded development of performant web applications using React
              and Next.js
            </li>
            <li>
              Engineered robust backend solutions using Express and Adonis
            </li>
            <li>
              Implemented dual-database architecture utilizing MongoDB and
              PostgreSQL
            </li>
            <li>
              Achieved significant performance improvements in page load times
            </li>
            <li>
              Led cross-functional collaboration initiatives for client
              requirement implementation
            </li>
          </ul>
        </div>

        {/* Feeef */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-semibold">
              Full-Stack Web Developer | Feeef
            </h3>
            <span className="text-gray-600">April 2024 - September 2024</span>
          </div>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Architected and developed full-stack applications using React and
              Next.js
            </li>
            <li>
              Designed and implemented RESTful APIs using Express and Adonis
            </li>
            <li>
              Managed complex data architectures across MongoDB and PostgreSQL
            </li>
            <li>Delivered critical features under strict deadlines</li>
            <li>Improved system stability through strategic bug resolution</li>
          </ul>
        </div>

        {/* CSEN */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-semibold">
              Full-Stack Developer | CSEN
            </h3>
            <span className="text-gray-600">2022 - 2023</span>
          </div>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Built and maintained web applications using React and Next.js
            </li>
            <li>
              Implemented efficient data management solutions using MongoDB and
              PostgreSQL
            </li>
            <li>Optimized backend performance using Express and Adonis</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
          Notable Projects
        </h2>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">
            EGSDZ - Educational Platform
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Built comprehensive learning platform for civil engineering
              students
            </li>
            <li>
              <strong>Tech Stack</strong>: Next.js, Express.js, Redis, MongoDB,
              Redux Toolkit
            </li>
            <li>
              Implemented responsive design using Framer Motion, Tailwind CSS,
              and ShadCN
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">
            Feeef - E-commerce Platform
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Developed Shopify-like platform for online store management</li>
            <li>
              <strong>Tech Stack</strong>: Adonis.js, PostgreSQL, Redis,
              Next.js, React, Remix
            </li>
            <li>
              Integrated advanced features using modern frontend technologies
            </li>
          </ul>
        </div>
      </section>

      {/* Skills */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Frontend</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>React.js, Next.js</li>
              <li>Tailwind CSS, Bootstrap</li>
              <li>Framer Motion, ShadCN</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Backend</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Node.js, Express.js, Adonis.js</li>
              <li>REST API Design</li>
              <li>Redis</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Databases</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>MongoDB</li>
              <li>PostgreSQL</li>
              <li>SQLite</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Tools & Others</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Git, GitHub</li>
              <li>Docker</li>
              <li>API Integration</li>
              <li>Performance Optimization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
          Education
        </h2>
        <h3 className="text-xl font-semibold">
          {` Bachelor's Degree in Technology`}
        </h3>
        <p>Saad Dahlab University (2021 - 2024)</p>
      </section>

      {/* Achievements */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
          Achievements
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Winner - Coding Master Hackathon (2nd Edition) - 2022, 2023</li>
          <li>Winner - HackFest Hackathon</li>
        </ul>
      </section>
    </div>
  );
};

export default Page;
