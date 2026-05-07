// src/components/Portfolio.jsx

import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Portfolio = () => {
  return (
    <>
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          html { scroll-behavior: smooth; }
          body { margin: 0; font-family: 'Segoe UI', Roboto, Helvetica, sans-serif; background-color: #f8fafc; color: #0f172a; }
          
          .hero { background: linear-gradient(-45deg, #0f172a, #1e293b, #1e3a8a, #0f172a); background-size: 400% 400%; animation: gradientBG 15s ease infinite; padding: 7rem 2rem; text-align: center; color: white; border-bottom: 5px solid #3b82f6; position: relative; overflow: hidden; }
          .hero > * { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
          .hero-greeting { color: #60a5fa; font-size: 1.2rem; margin: 0 0 10px 0; font-weight: 800; text-transform: uppercase; letter-spacing: 3px; animation-delay: 0.1s; }
          .hero h1 { font-size: 4.5rem; margin: 0; background: linear-gradient(to right, #60a5fa, #c084fc, #60a5fa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-size: 200% auto; animation: gradientBG 5s linear infinite, fadeInUp 0.8s ease-out 0.2s forwards; }
          .hero-title { font-size: 1.6rem; color: #e2e8f0; margin-top: 10px; font-weight: 400; animation-delay: 0.3s; }
          .hero-intro { max-width: 600px; margin: 15px auto; color: #94a3b8; line-height: 1.7; font-size: 1.15rem; animation-delay: 0.4s; }
          .hero-buttons { margin-top: 35px; display: flex; gap: 20px; justify-content: center; animation-delay: 0.5s; }
          .nav { margin-top: 3.5rem; animation-delay: 0.6s; }
          .nav a { color: #e2e8f0; text-decoration: none; margin: 0 15px; font-size: 1.1rem; font-weight: 500; transition: color 0.3s; }
          .nav a:hover { color: #60a5fa; }
          
          .section { padding: 5rem 2rem; max-width: 1000px; margin: auto; }
          .section-title { font-size: 2.5rem; margin-bottom: 2rem; color: #0f172a; position: relative; display: inline-block; }
          .section-title::after { content: ''; position: absolute; width: 60px; height: 5px; background: linear-gradient(to right, #2563eb, #60a5fa); bottom: -10px; left: 0; border-radius: 5px; }
          .about-text { font-size: 1.25rem; line-height: 1.9; color: #334155; }
          
          .skills-container { display: flex; flex-wrap: wrap; gap: 15px; }
          .skill-badge { background: rgba(37,99,235,0.05); padding: 12px 24px; border-radius: 50px; font-weight: 600; color: #1d4ed8; border: 1px solid rgba(37,99,235,0.2); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: default; display: inline-flex; align-items: center; }
          .skill-badge:hover { transform: translateY(-5px); background: #2563eb; color: white; box-shadow: 0 10px 20px -5px rgba(37,99,235,0.4); border-color: #2563eb; }
          
          .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
          .project-card { background: white; padding: 2.5rem 2rem; border-radius: 20px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); border: 1px solid #f1f5f9; position: relative; overflow: hidden; }
          .project-card::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(to right, #3b82f6, #a855f7); transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease; }
          .project-card:hover { transform: translateY(-12px); box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04); border-color: #e2e8f0; }
          .project-card:hover::before { transform: scaleX(1); }
          .project-card h3 { margin-top: 0; color: #0f172a; font-size: 1.4rem; }
          .project-card p { color: #475569; line-height: 1.6; margin-bottom: 1.5rem; }
          
          .btn { display: inline-block; padding: 12px 28px; background: #2563eb; color: white; text-decoration: none; border-radius: 10px; font-weight: bold; transition: all 0.3s ease; border: none; cursor: pointer; position: relative; overflow: hidden; z-index: 1; }
          .btn::after { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent); transition: left 0.5s ease; z-index: -1; }
          .btn:hover { transform: translateY(-3px); box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3); }
          .btn:hover::after { left: 100%; }
          .btn-outline { background: transparent; border: 2px solid #3b82f6; color: #3b82f6; }
          .btn-outline:hover { background: rgba(59, 130, 246, 0.1); }
          .hero .btn-outline { border-color: #93c5fd; color: white; }
          .hero .btn-outline:hover { background: rgba(255,255,255,0.1); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2); }
          
          .contact-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; background: white; padding: 4rem; border-radius: 20px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.05); border: 1px solid #f1f5f9; }
          .contact-info p { font-size: 1.15rem; color: #475569; margin-bottom: 20px; }
          .contact-info a { color: #2563eb; text-decoration: none; font-weight: bold; transition: color 0.3s; }
          .contact-info a:hover { color: #1d4ed8; }
          .contact-form { display: flex; flex-direction: column; gap: 15px; }
          .input-field { padding: 16px; border: 2px solid #e2e8f0; border-radius: 10px; font-size: 1rem; width: 100%; box-sizing: border-box; transition: all 0.3s ease; font-family: inherit; background: #f8fafc; }
          .input-field:focus { outline: none; border-color: #2563eb; background: white; box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1); }
          textarea.input-field { min-height: 150px; resize: vertical; }
          
          .footer { background: #0f172a; color: #64748b; text-align: center; padding: 3rem; margin-top: 5rem; font-size: 1rem; border-top: 1px solid #1e293b; }
        `}
      </style>

      {/* HEADER */}
      <header className="hero">
        <p className="hero-greeting">Hello, I am</p>
        <h1>{portfolioData.name}</h1>
        <p className="hero-title">{portfolioData.title}</p>
        <p className="hero-intro">{portfolioData.intro}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn">My Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="about-text" dangerouslySetInnerHTML={{ __html: portfolioData.aboutMe }}></p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-container">
          {portfolioData.skills.map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill.name} <span style={{ opacity: 0.7, fontWeight: 'normal', fontSize: '0.9em' }}>({skill.level})</span>
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {portfolioData.projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noreferrer" className="btn">View Project &rarr;</a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p><strong>Email:</strong> <br/><a href={`mailto:${portfolioData.contact.email}`}>{portfolioData.contact.email}</a></p>
            <p><strong>Phone:</strong> <br/>{portfolioData.contact.phone}</p>
          </div>

          <form 
            className="contact-form" 
            onSubmit={(e) => { e.preventDefault(); alert('Thank you! Aapka message send ho gaya hai.'); }}
          >
            <input type="text" placeholder="Your Name" required className="input-field" />
            <input type="email" placeholder="Your Email" required className="input-field" />
            <textarea placeholder="Your Message" required className="input-field"></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Portfolio;
