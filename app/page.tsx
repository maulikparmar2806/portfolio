import Image from "next/image";
import Section from "@/components/Section";
import Typewriter from "@/components/Typewriter";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex min-h-screen flex-col-reverse md:flex-row items-center justify-center gap-12 pt-32 pb-20 overflow-hidden">
        <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 mt-6 rounded-full bg-surface border border-border text-xs font-semibold text-primary uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Freelance & Contract
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
            <Typewriter
              segments={[
                { text: "Transforming Complex Ideas into" },
                { text: "Production-Ready Code.", className: "text-gradient ml-2" }
              ]}
              speed={50}
            />
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl leading-relaxed">
            Software Engineer with expertise in designing and <span className="text-white font-medium">delivering scalable, secure, and high-performance systems</span> that power business growth and user engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:-translate-y-1 flex items-center justify-center gap-2 overflow-hidden"
            >
              <span className="relative z-10 text-lg uppercase tracking-wider">Hire Me</span>
              <svg className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5-5 5M6 7l5 5-5 5" />
              </svg>
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </a>
            <a
              href="#resume"
              className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <span className="text-lg uppercase tracking-wider opacity-90 group-hover:opacity-100">Resume</span>
              <svg className="w-5 h-5 opacity-90 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center relative animate-in fade-in zoom-in duration-1000">
          <div className="relative w-[220px] h-[220px] md:w-[320px] md:h-[320px] md:translate-x-8">
            {/* Decorative background element */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="w-full h-full rounded-full border-2 border-primary/30 p-3 ring-offset-4 ring-offset-background">
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-surface shadow-2xl">
                <Image
                  src="/profile.jpeg"
                  alt="Professional Portait"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <Section id="services" title="Professional Services" subtitle="Specialized engineering solutions tailored for startups and businesses looking for reliability and scalability.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Backend Development",
              description: "Architecting robust and scalable server-side systems using Django, FastAPI, and Spring Boot. High-performance logic tailored to your business needs.",
              icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
              items: ["Django", "FastAPI", "Spring Boot", "Flask"]
            },
            {
              title: "API Design & Integration",
              description: "Designing RESTful and GraphQL APIs that are secure, well-documented, and easy to consume. Seamless integration with third-party services.",
              icon: "M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z",
              items: ["RESTful APIs", "GraphQL", "OAuth2", "Swagger"]
            },
            {
              title: "DevOps & Cloud",
              description: "Automating deployments and managing infrastructure with Docker, CI/CD pipelines, and Linux server optimization for maximum uptime.",
              icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
              items: ["Docker", "CI/CD", "Linux", "AWS/GCP"]
            },
            {
              title: "Full-Stack Development",
              description: "Building end-to-end web applications with React and MUI, ensuring a seamless bridge between powerful backends and intuitive frontends.",
              icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
              items: ["React", "Material UI", "Next.js", "State Management"]
            },
            {
              title: "Database Engineering",
              description: "Optimizing data storage and retrieval with MySQL, PostgreSQL, and Oracle. Schema design and query optimization for high load.",
              icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4",
              items: ["PostgreSQL", "MySQL", "Oracle", "Redis"]
            },
            {
              title: "AI Integration",
              description: "Preparing your business for the future by integrating AI and ML capabilities into existing workflows and applications.",
              icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
              items: ["LLM Integration", "RAG", "Python", "Data Processing"]
            },
          ].map((service, index) => (
            <div key={index} className="p-8 rounded-xl bg-surface border border-border hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={service.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.items.map((item) => (
                  <span key={item} className="px-2 py-1 bg-background text-[10px] font-bold text-primary rounded-md border border-border/50 uppercase">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" title="Professional Experience" subtitle="A track record of delivering high-quality software solutions in fast-paced environments." dark>
        <div className="space-y-12">
          {[
            {
              company: "Emerging 5",
              role: "Software Engineer Intern",
              period: "2024 - 2025",
              impact: [
                "Worked as a Software Engineer Intern with a focus on backend development using Java and Spring Boot.",
                "Developed RESTful APIs using Spring Boot and implemented business logic for core application modules.",
                "Integrated MySQL databases using Spring Data JPA and optimized queries for improved performance.",
                "Collaborated with frontend teams and gained hands-on experience building UI components using React.",
                "Learned full-stack development fundamentals, debugging techniques, and clean code practices."
              ],
              tech: ["Java", "Spring Boot", "MySQL", "React", "REST APIs"]
            },
            {
              company: "Cilans Systems Pvt. Ltd.",
              role: "Software Engineer",
              period: "2025 - Present",
              impact: [
                "Developed scalable backend services using Django, FastAPI, and Flask for production-level applications.",
                "Designed and implemented secure REST APIs for handling authentication, data processing, and integrations.",
                "Deployed and managed applications on AWS, including EC2, S3, and RDS.",
                "Optimized application performance and ensured reliability through proper logging and error handling."
              ],
              tech: ["Django", "FastAPI", "Flask", "AWS", "PostgreSQL"]
            },
          ].map((exp, index) => (
            <div key={index} className="relative pl-8 border-l border-border hover:border-primary transition-colors group">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-border group-hover:bg-primary transition-colors"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-white leading-tight">{exp.role}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <span className="text-sm font-semibold text-text-secondary px-3 py-1 bg-background rounded-full border border-border mt-1 md:mt-0 w-fit">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2 mb-6">
                {exp.impact.map((item, i) => (
                  <li key={i} className="text-text-secondary text-sm flex gap-3">
                    <span className="text-primary mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span key={t} className="text-[11px] font-mono text-text-secondary">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" title="Featured Projects" subtitle="A selection of production-level projects showcasing technical depth and problem-solving capabilities.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Placement Management System – Gujarat Vidyapith University",
              problem:
                "Manual placement coordination made it difficult for students, coordinators, and recruiters to manage placement activities efficiently.",
              solution:
                "Developed a full-stack placement management system using Spring Boot for backend services and React for an interactive user interface.",
              features: [
                "Student & Recruiter Management",
                "Job Posting & Application Tracking",
                "Role-based Access Control",
                "Placement Reports & Analytics"
              ],
              tech: ["Spring Boot", "React", "MySQL", "REST APIs"],
              image:
                "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
            },
            {
              title: "DeepBot – Telegram Bot",
              problem:
                "Users needed an automated assistant to quickly fetch information and perform actions within Telegram.",
              solution:
                "Developed a Django-based Telegram bot that processes user commands and responds with intelligent, automated outputs.",
              features: [
                "Telegram Bot Integration",
                "Command-based Interaction",
                "Automated Responses",
                "Backend Admin Control"
              ],
              tech: ["Django", "Python", "Telegram Bot API"],
              image:
                "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800"
            },
            {
              title: "Granth AI",
              problem:
                "Students and researchers faced difficulty in quickly understanding and extracting insights from large textual content.",
              solution:
                "Built an AI-powered web application using Django to analyze, summarize, and extract meaningful insights from documents.",
              features: [
                "Text Summarization",
                "Keyword Extraction",
                "Document Analysis",
                "User-friendly Dashboard"
              ],
              tech: ["Django", "Python", "NLP", "AI Models"],
              image:
                "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800"
            }
          ].map((project, index) => (
            <div key={index} className="group overflow-hidden rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all flex flex-col">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <div className="space-y-4 mb-6 flex-1">
                  <div>
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1">Problem</h4>
                    <p className="text-sm text-text-secondary">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1">Solution</h4>
                    <p className="text-sm text-text-secondary">{project.solution}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 bg-background/50 text-[10px] font-bold text-white rounded border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="Expertise & Skills" subtitle="A comprehensive overview of my technical capabilities and professional interpersonal skills." dark>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Technical Skills Container */}
          <div className="flex-[3]">
            <h3 className="text-sm font-extrabold text-primary uppercase tracking-[0.2em] mb-10 flex items-center gap-3">
              Technical Skills
              {/* <span className="h-[1px] flex-1 bg-white/10"></span> */}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { category: "Backend", skills: ["Django", "FastAPI", "Flask", "Spring Boot"] },
                { category: "Frontend", skills: ["React", "Next.js"] },
                { category: "DevOps", skills: ["Docker", "CI/CD", "Linux", "AWS", "Azure"] },
                { category: "Databases", skills: ["PostgreSQL", "MySQL", "MongoDB"] },
              ].map((cat, index) => (
                <div key={index} className="space-y-4">
                  <h4 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">{cat.category}</h4>
                  <div className="flex flex-col gap-2">
                    {cat.skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors group">
                        <div className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></div>
                        <span className="text-sm font-medium">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical Divider for Desktop */}
          <div className="hidden lg:block w-[1px] bg-white/5 self-stretch"></div>

          {/* Soft Skills Container */}
          <div className="flex-1">
            <h3 className="text-sm font-extrabold text-primary uppercase tracking-[0.2em] mb-10 flex items-center gap-3">
              Soft Skills
              <span className="h-[1px] flex-1 bg-white/10 lg:hidden"></span>
            </h3>
            <div className="space-y-6">
              {[
                { name: "Problem Solving", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
                { name: "Team Leadership", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
                // { name: "Technical Writing", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
                { name: "Adaptability", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
                { name: "Agile Management", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              ].map((skill) => (
                <div key={skill.name} className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-white/5 flex items-center justify-center text-text-secondary group-hover:text-primary group-hover:border-primary/20 transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={skill.icon} />
                    </svg>
                  </div>
                  <span className="text-sm font-bold text-text-secondary group-hover:text-white transition-colors">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Education & Hobbies Section */}
      <Section id="education" title="Education & Life" subtitle="My academic background and the things that keep me inspired outside of coding.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Column */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-4 group">
              <div className="flex items-center">
                <span className="w-10 h-[2px] bg-primary rounded-full"></span>
                <span className="w-2 h-2 rounded-full bg-primary ml-1 shadow-[0_0_8px_#10b981]"></span>
              </div>
              Education
            </h3>
            <div className="space-y-6">
              {[
                {
                  degree: "Master of Computer Applications (MCA)",
                  institution: "Gujarat Vidyapith University",
                  period: "2023 - 2025",
                  description: "Specialized in Advanced Software Engineering, Distributed Systems, and AI-driven applications."
                },
                {
                  degree: "Bachelor of Computer Applications (BCA)",
                  institution: "Gujarat University",
                  period: "2020 - 2023",
                  description: "Focused on core Computer Science fundamentals, Web Technologies, and Database Management."
                }
              ].map((edu, index) => (
                <div key={index} className="p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/20 transition-all group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{edu.degree}</h4>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">{edu.period}</span>
                  </div>
                  <p className="text-sm font-medium text-text-secondary mb-3">{edu.institution}</p>
                  <p className="text-sm text-text-secondary/80 leading-relaxed italic border-l-2 border-white/10 pl-4">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies Column */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-4 group">
              <div className="flex items-center">
                <span className="w-10 h-[2px] bg-primary rounded-full"></span>
                <span className="w-2 h-2 rounded-full bg-primary ml-1 shadow-[0_0_8px_#10b981]"></span>
              </div>
              Interests & Hobbies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "Reading", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
                { name: "Singing", icon: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" },
                { name: "Travelling", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
              ].map((hobby) => (
                <div key={hobby.name} className="p-6 rounded-2xl bg-surface border border-white/5 flex flex-col items-center justify-center text-center gap-4 hover:border-primary/40 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={hobby.icon} />
                    </svg>
                  </div>
                  <span className="text-sm font-bold text-white uppercase tracking-widest">{hobby.name}</span>
                </div>
              ))}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 flex flex-col items-center justify-center text-center hidden sm:flex">
                <span className="text-primary text-xs font-mono uppercase tracking-tighter">Life Bloom</span>
                <span className="text-white/40 text-[10px] mt-1 italic">Exploring the world beyond code</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Resume Section
      <Section id="resume" title="Resume" dark>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">View My Full Professional Resume</h3>
          <p className="text-text-secondary max-w-lg mb-8">
            Interested in a more detailed breakdown of my qualifications and experience? Download my latest resume in PDF format.
          </p>
          <button className="px-8 py-4 bg-primary hover:bg-emerald-600 text-white font-bold rounded-lg transition-all flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Resume (PDF)
          </button>
        </div>
      </Section> */}

      {/* Contact Section */}
      <Section id="contact" title="Get in Touch" subtitle="Let's discuss your next project or potential collaboration. I'm always open to interesting engineering challenges.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Email</h4>
                <p className="text-text-secondary">maulikparmar2806@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">LinkedIn</h4>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">-</a>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">GitHub</h4>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">-</a>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <footer className="w-full py-12 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-6 flex justify-center items-center">
          <div className="text-sm text-text-secondary text-center">
            © {new Date().getFullYear()} Maulik Parmar. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
