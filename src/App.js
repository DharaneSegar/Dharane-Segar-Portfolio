import "./style.css";
import React, { useState } from "react";
import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMenu, FiX, FiExternalLink, FiAward, FiBookOpen, FiCode } from "react-icons/fi";
import portrait from "./Assets/Dharane.png";
import bioMentor from "./Assets/Projects/BioMentor.jpg";
import solarFlare from "./Assets/Projects/SolarFlare.webp";
import learnHub from "./Assets/Projects/LearnHub.webp";
import iCorner from "./Assets/Projects/iCorner.avif";

const github = "https://github.com/DharaneSegar";
const linkedin = "https://www.linkedin.com/in/dharane-segar/";
const projects = [
 {number:"01",name:"BioMentor",category:"AI · NLP · Research",image:bioMentor,description:"An AI-powered learning platform for Sri Lankan A/L Biology students. My work focused on transformer-based summarisation, retrieval-augmented generation, multilingual notes and text-to-speech support.",stack:["Python","Flan-T5","RAG","FAISS","gTTS"],link:"https://github.com/DharaneSegar/BioMentor-Summarization-Module"},
 {number:"02",name:"Solar Flare",category:"Computer Vision · Full Stack",image:solarFlare,description:"A virtual try-on experience for an optical store, allowing customers to preview eyewear using a device camera and computer-vision-based face tracking.",stack:["React","Node.js","OpenCV","MongoDB"],link:"https://github.com/DharaneSegar/Solar-Flare"},
 {number:"03",name:"LearnHub",category:"Web · Microservices",image:learnHub,description:"A course platform supporting learners, instructors and administrators, with course discovery, enrolment and learning progress workflows.",stack:["React","Node.js","MongoDB","Docker"],link:"https://github.com/DharaneSegar/Educational-Platform-for-Online-Learning"},
 {number:"04",name:"iCorner",category:"E-commerce · Web & Mobile",image:iCorner,description:"A multi-vendor e-commerce solution combining a web administration portal with an Android customer application for browsing, ordering and tracking purchases.",stack:["C#","ASP.NET","React","MongoDB","Android"],link:"https://github.com/DharaneSegar/iCorner"}
];
const skills = [
 {group:"Languages",items:["Java","Python","JavaScript","TypeScript","SQL","C#"]},
 {group:"Frontend",items:["React.js","Next.js","Redux","Material UI","HTML & CSS"]},
 {group:"Backend & APIs",items:["Spring Boot","GraphQL","Node.js","REST APIs","FastAPI"]},
 {group:"Data & AI",items:["PostgreSQL","MongoDB","PyTorch","Transformers","RAG","FAISS"]},
 {group:"Tools & Platforms",items:["Docker","Git","Postman","Azure","Vercel","WSO2"]}
];
function Heading({eyebrow,title,note}) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{note && <p>{note}</p>}</div>; }

function App() {
 const [menuOpen,setMenuOpen] = useState(false);
 const closeMenu = () => setMenuOpen(false);
 const navItems = [["About","#about"],["Experience","#experience"],["Work","#work"],["Research","#research"],["Skills","#skills"]];
 return <div className="site-shell">
  <header className="site-header">
   <a className="brand" href="#top" onClick={closeMenu}>DS<span>.</span></a>
   <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<FiX/>:<FiMenu/>}</button>
   <nav className={menuOpen?"main-nav open":"main-nav"}>{navItems.map(([label,href])=><a key={href} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <FiArrowUpRight/></a></nav>
  </header>
  <main id="top">
   <section className="hero section-wrap">
    <div className="hero-copy">
     <div className="availability"><span className="availability-dot"/> SOFTWARE ENGINEER · COLOMBO, SRI LANKA</div>
     <h1>Building useful<br/><span>things with code.</span></h1>
     <p className="hero-intro">I'm Dharane, a Software Engineer with a strong foundation in software engineering and a growing focus on AI and machine learning.</p>
     <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <FiArrowUpRight/></a><a className="text-link" href="#contact">Get in touch <FiArrowDownRight/></a></div>
     <div className="hero-socials"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub/></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin/></a></div>
    </div>
    <div className="hero-visual"><div className="portrait-frame"><img src={portrait} alt="Dharane Segar"/></div><div className="portrait-caption"><span>01 / INTRODUCTION</span><span>Curious by nature. Engineer by craft.</span></div><div className="hero-stamp"><FiCode/><span>Ideas into<br/>implementation</span></div></div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i/></a>
   </section>

   <section className="about-section section-wrap" id="about">
    <div className="section-index">01 <span>ABOUT</span></div>
    <div className="about-grid"><Heading eyebrow="A little about me" title={<>Engineering with<br/><em>purpose.</em></>}/><div className="about-copy">
     <p className="lead">I enjoy turning complex problems into thoughtful, reliable software.</p>
     <p>I'm currently a Software Engineer at GTN Technologies, contributing to the development and support of enterprise software. My experience spans frontend and backend engineering, API development, databases and production support.</p>
     <p>Alongside my industry work, I explore artificial intelligence through projects and research in natural language processing, retrieval-augmented generation and computer vision. I'm especially interested in building intelligent systems that solve meaningful, real-world problems.</p>
     <a className="inline-link" href={linkedin} target="_blank" rel="noreferrer">More about my journey <FiArrowUpRight/></a>
    </div></div>
    <div className="achievement-strip">
     <div><FiAward/><strong>First Class Honours</strong><span>SLIIT · Software Engineering</span></div>
     <div><FiAward/><strong>Gold Medalist</strong><span>Faculty of Computing · 2025</span></div>
     <div><FiBookOpen/><strong>7× Dean's List</strong><span>Academic excellence</span></div>
    </div>
   </section>

   <section className="experience-section section-wrap" id="experience">
    <div className="section-index">02 <span>EXPERIENCE</span></div>
    <Heading eyebrow="Where I've contributed" title="Experience" note="Learning, building and growing with teams that ship real software."/>
    <div className="timeline">
     <article className="timeline-item"><div className="timeline-date">NOV 2025 — PRESENT</div><div className="timeline-marker"/><div className="timeline-content"><div className="timeline-top"><div><h3>Software Engineer</h3><h4>GTN Technologies</h4></div><span className="work-type">FULL-TIME</span></div><p>Part of the Post Trade team, working on GTN Axis across development, testing, bug fixing and production support. Contributing to reliable software delivery in a financial technology environment.</p><div className="tag-list"><span>Java</span><span>Spring Boot</span><span>React</span><span>GraphQL</span><span>PostgreSQL</span></div></div></article>
     <article className="timeline-item"><div className="timeline-date">AUG 2023 — JAN 2024</div><div className="timeline-marker"/><div className="timeline-content"><div className="timeline-top"><div><h3>Software Engineer Intern</h3><h4>WSO2</h4></div><span className="work-type">INTERNSHIP</span></div><p>Worked with the Engineering team on backend services and API-led integrations. Built and explored solutions using Ballerina and Spring Boot, and gained hands-on experience with Micro Integrator, API Manager, Docker and API testing.</p><div className="tag-list"><span>Ballerina</span><span>Spring Boot</span><span>WSO2 MI</span><span>API Manager</span><span>Docker</span></div></div></article>
    </div>
   </section>

   <section className="work-section section-wrap" id="work">
    <div className="section-index">03 <span>SELECTED WORK</span></div>
    <Heading eyebrow="A few things I've built" title="Selected projects" note="A mix of industry-inspired engineering, academic work and AI experimentation."/>
    <div className="project-grid">{projects.map(project=><article className="project-card" key={project.number}>
     <div className="project-image"><img src={project.image} alt={project.name}/><span className="project-number">{project.number}</span></div>
     <div className="project-meta">{project.category}</div><div className="project-title-row"><h3>{project.name}</h3><a href={project.link} target="_blank" rel="noreferrer" aria-label={"Open " + project.name + " on GitHub"}><FiArrowUpRight/></a></div>
     <p>{project.description}</p><div className="tag-list">{project.stack.map(item=><span key={item}>{item}</span>)}</div><a className="project-link" href={project.link} target="_blank" rel="noreferrer">View project <FiExternalLink/></a>
    </article>)}</div>
    <div className="all-work-link"><a className="inline-link" href={github} target="_blank" rel="noreferrer">Explore more on GitHub <FiArrowUpRight/></a></div>
   </section>

   <section className="research-section section-wrap" id="research">
    <div className="section-index">04 <span>RESEARCH</span></div>
    <div className="research-layout"><Heading eyebrow="Research & publications" title={<>Curiosity beyond<br/><em>the code.</em></>} note="Exploring how AI can make learning more accessible and engaging."/>
     <div className="publication-list">
      <article className="publication"><span className="publication-type">CONFERENCE PAPER · 2026</span><h3>Empowering A/L Biology in Sri Lanka: BioMentor, a Student-Centric Platform for English-Medium Students</h3><p>D. Segar, S. Sivapalan, S. Srikanthan, G. A. Srirajan, S. Kasthuriarachchi & K. Rajendran</p><span className="publication-venue">Proceedings of the 16th ICCCNT 2025 · EPiC Series in Computing, Vol. 115, pp. 1876–1886</span><a className="inline-link" href="https://easychair.org/publications/paper/WRl7" target="_blank" rel="noreferrer">Read publication <FiArrowUpRight/></a></article>
      <article className="publication"><span className="publication-type">JOURNAL ARTICLE · 2025</span><h3>BioMentor – Personalized E-Learning Platform for A/L Biology Students</h3><p>Research on a personalised digital learning experience designed around the needs of Advanced Level Biology students.</p><a className="inline-link" href="https://www.propulsiontechjournal.com/index.php/journal/article/view/9271" target="_blank" rel="noreferrer">Read publication <FiArrowUpRight/></a></article>
      <article className="publication"><span className="publication-type">JOURNAL ARTICLE · 2023</span><h3>Enhancing E-Commerce Experience through Virtual Fitting Rooms</h3><p>Exploring virtual fitting technology as a way to make online shopping more interactive and personal.</p><a className="inline-link" href="https://propulsiontechjournal.com/index.php/journal/article/view/1385" target="_blank" rel="noreferrer">Read publication <FiArrowUpRight/></a></article>
     </div>
    </div>
   </section>

   <section className="skills-section section-wrap" id="skills">
    <div className="section-index">05 <span>TOOLKIT</span></div>
    <Heading eyebrow="Tools of the trade" title="Skills & technologies" note="Technologies I've worked with across professional, academic and personal projects."/>
    <div className="skills-grid">{skills.map((group,index)=><article className="skill-group" key={group.group}><span className="skill-index">0{index+1}</span><h3>{group.group}</h3><div className="tag-list">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div>
   </section>

   <section className="education-section section-wrap" id="education">
    <div className="section-index">06 <span>EDUCATION</span></div>
    <div className="education-card"><div className="education-icon"><FiBookOpen/></div><div><span className="eyebrow">2021 — 2025</span><h3>BSc (Hons) in Information Technology</h3><h4>Specialising in Software Engineering · SLIIT</h4><p>First Class Honours · CGPA 3.85 / 4.00</p></div><div className="education-award"><FiAward/><span>Gold Medal<br/>Academic Excellence · 2025</span></div></div>
    <div className="award-note"><FiAward/><span><strong>Best Performance Award — Software Engineering (2025)</strong> · Awarded for academic performance in the Software Engineering specialisation.</span></div>
   </section>

   <section className="contact-section section-wrap" id="contact">
    <div className="section-index">07 <span>CONTACT</span></div>
    <div className="contact-panel"><span className="eyebrow">Have a project or opportunity in mind?</span><h2>Let's make something<br/><em>meaningful.</em></h2><p>I'm always happy to connect with people working on thoughtful products, software and AI-driven ideas.</p><div className="contact-actions"><a className="button button-light" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <FiArrowUpRight/></a><a className="contact-social" href={github} target="_blank" rel="noreferrer"><FiGithub/> GitHub</a></div></div>
   </section>
  </main>
  <footer className="site-footer section-wrap"><a className="brand" href="#top">DS<span>.</span></a><span>Designed & built with care by Dharane Segar.</span><a href="#top">BACK TO TOP ↑</a></footer>
 </div>;
}
export default App;
