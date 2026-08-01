'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Code2, Github, GitBranch } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { PROJECT_LINKS } from '@/lib/constants';

interface ProjectData {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  role: string;
  duration: string;
  status: 'Completed' | 'In Progress' | 'Research' | 'Production';
  impact: string[];
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  image: string;
}

const projects: ProjectData[] = [
  {
    id: '1',
    slug: 'coderipple',
    title: 'CodeRipple',
    category: 'Deep Learning',
    summary: 'Advanced code understanding using graph neural networks.',
    description: 'CodeRipple leverages CodeBERT and GraphCodeBERT to perform semantic code analysis with graph-based representations. The system understands code structure, dependencies, and patterns to provide intelligent recommendations and insights.',
    role: 'AI Engineer',
    duration: '3 Weeks',
    status: 'Production',
    impact: [
      'Achieved 94% accuracy on code analysis tasks',
      'Supports real-time inference across 150K+ code samples',
      'Optimized model performance for scalable deployment',
    ],
    technologies: ['Python', 'CodeBERT', 'GraphCodeBERT', 'PyTorch', 'Graph Neural Networks'],
    githubUrl: 'https://github.com/Bilalktk79',
    demoUrl: 'https://coderipple.netlify.app',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-07-14%20091332-P6PVfvud0OtrzyXRr5V0G6AfaiClKT.png',
  },
  {
    id: '2',
    slug: 'lulc-classification',
    title: 'LULC Classification',
    category: 'Computer Vision',
    summary: 'Satellite imagery analysis for land use and land cover detection.',
    description: 'Deep learning-powered satellite image analysis system that performs semantic segmentation to detect and classify land use and land cover types across diverse geographic regions. The system achieves production-grade accuracy.',
    role: 'Computer Vision Engineer',
    duration: '21 Days',
    status: 'Production',
    impact: [
      'Achieved 89% segmentation accuracy across diverse regions',
      'Reduced manual processing time by 80%',
      'Successfully deployed end-to-end pipeline',
    ],
    technologies: ['PyTorch', 'Semantic Segmentation', 'CNN', 'Satellite Imagery', 'GDAL'],
    githubUrl: 'https://github.com/Bilalktk79',
    demoUrl: 'https://github.com/Bilalktk79',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-07-14%20at%202.17.56%20PM-4vrgqs7qXidl5ocY2ga5CdC95DdCC2.jpeg',
  },
  {
    id: '3',
    slug: 'gitcollab',
    title: 'GitCollab',
    category: 'Full Stack',
    summary: 'Real-time GitHub repository management dashboard.',
    description: 'Complete GitHub repository manager with real-time synchronization and an interactive dashboard. Built with FastAPI backend and React frontend, providing seamless developer workflow and comprehensive repository analytics.',
    role: 'Full Stack Developer',
    duration: '18 Days',
    status: 'Production',
    impact: [
      'Supports real-time repository synchronization',
      'Handles 1000+ concurrent users',
      'Reduced setup time by 70%',
    ],
    technologies: ['FastAPI', 'React', 'GitHub API', 'WebSocket', 'PostgreSQL'],
    githubUrl: 'https://github.com/Bilalktk79',
    demoUrl: 'https://git-collab-4wz9.vercel.app/login',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-07-14%20100123-roWIAbyabgNPXwNdG67SvGjUuIcp5A.png',
  },
  {
    id: '4',
    slug: 'rag-chatbot',
    title: 'RAG Chatbot',
    category: 'AI/ML',
    summary: 'Intelligent chatbot with retrieval-augmented generation.',
    description: 'Advanced retrieval-augmented generation chatbot system with multi-turn conversation capabilities. Integrates vector search, LangChain framework, and LLMs to provide context-aware, intelligent responses backed by real document data.',
    role: 'ML Engineer',
    duration: '2 Weeks',
    status: 'Production',
    impact: [
      'Provides context-aware responses with 95% accuracy',
      'Supports real-time document retrieval',
      'Successfully deployed to production',
    ],
    technologies: ['LangChain', 'Python', 'LLMs', 'Vector Database', 'Prompt Engineering'],
    githubUrl: 'https://github.com/Bilalktk79/rag-chatbot.git',
    demoUrl: 'https://github.com/Bilalktk79/rag-chatbot.git',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-s8nSJFTFNVvd2Y10R7HSv1UGWgpiRd.png',
  },
  {
    id: '5',
    slug: 'crime-reporting',
    title: 'Crime Reporting System',
    category: 'Full Stack',
    summary: 'Real-time crime alert platform with live tracking.',
    description: 'Comprehensive real-time crime alert platform featuring socket-based communication for instant notifications. Includes JWT authentication, location-based alerts, live tracking, and an intuitive dashboard for law enforcement.',
    role: 'Full Stack Developer',
    duration: '27 Days',
    status: 'Production',
    impact: [
      'Supports real-time notifications to 500+ users',
      'Reduced response time by 60%',
      'Achieved 99.8% uptime',
    ],
    technologies: ['FastAPI', 'React', 'Socket.IO', 'JWT', 'Redis', 'Geolocation'],
    githubUrl: 'https://github.com/Bilalktk79/crime-alert-system.git',
    demoUrl: 'https://github.com/Bilalktk79/crime-alert-system.git',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  },
  {
    id: '6',
    slug: 'ai-client-hunting',
    title: 'AI Client Hunting Platform',
    category: 'AI/ML',
    summary: 'Intelligent B2B lead generation system.',
    description: 'Intelligent B2B lead generation platform powered by multi-agent AI systems. Utilizes advanced reasoning, market analysis, and personalization algorithms to identify and rank potential clients with precision.',
    role: 'AI Engineer',
    duration: '3 Weeks',
    status: 'Research',
    impact: [
      'Improved lead quality by 85%',
      'Reduced manual research time by 75%',
      'Successfully processed 10K+ companies',
    ],
    technologies: ['LangChain', 'Python', 'Multi-Agent Systems', 'AI Reasoning', 'Data Pipeline'],
    githubUrl: 'https://github.com/Bilalktk79',
    demoUrl: 'https://github.com/Bilalktk79',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  },
];

function ProjectActionButton({
  href,
  icon: Icon,
  label,
  isDisabled,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  isDisabled: boolean;
}) {
  if (isDisabled || !href || href === '#') {
    return (
      <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-subtle bg-surface/30 text-secondary/50 cursor-not-allowed opacity-50">
        {Icon}
        <span className="text-sm font-medium">Coming Soon</span>
      </div>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ x: 4 }}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-subtle bg-surface hover:border-[#18E0C4]/50 text-secondary hover:text-[#18E0C4] transition-all duration-300 hover:shadow-lg hover:shadow-[#18E0C4]/10"
    >
      {Icon}
      <span className="text-sm font-medium">{label}</span>
    </motion.a>
  );
}

export function FeaturedProjects() {
  return (
    <section className="section-spacing bg-dark border-t border-subtle" id="projects">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-24 md:mb-32"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">Featured Projects</h2>
          <p className="text-lg text-secondary max-w-2xl leading-relaxed">
            Premium editorial case studies showcasing production-grade AI systems, computer vision, and full-stack development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-40 md:space-y-40">
          {projects.map((project, idx) => {
            const isImageLeft = idx % 2 === 0;
            const demoDisabled = !project.demoUrl || project.demoUrl === '#';
            const githubDisabled = !project.githubUrl || project.githubUrl === '#';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 items-center min-h-[520px]"
              >
                {/* Image Section */}
                <motion.div
                  initial={{ opacity: 0, x: isImageLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.1 + 0.2 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className={`relative group flex items-center justify-center ${
isImageLeft
? "lg:order-1"
: "lg:order-2"
}`}
                >
                  <div className="
relative
w-full
max-w-[650px]
aspect-[16/10]
overflow-hidden
rounded-3xl
border
border-white/10
bg-[#0f0f10]
shadow-2xl
">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="
object-contain
transition-transform
duration-500
group-hover:scale-105
p-4
"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>

                {/* Content Section */}
                <motion.div
                  initial={{ opacity: 0, x: isImageLeft ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.1 + 0.2 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className={`space-y-8 flex flex-col justify-center ${
isImageLeft
? "lg:order-2"
: "lg:order-1"
}`}
                >
                  {/* Category & Status */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <p className="text-[#18E0C4] text-xs font-semibold uppercase tracking-widest">
                        {project.category}
                      </p>
                      <span className="px-3 py-1 bg-[#18E0C4]/10 border border-[#18E0C4]/30 rounded-full text-xs font-medium text-[#18E0C4]">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-4">
                    <h3 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-lg text-secondary leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-body text-secondary/80 leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  {/* Project Details Grid */}
                  <div className="grid grid-cols-3 gap-6 py-6 px-6 bg-surface/30 border border-subtle/30 rounded-xl">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-secondary/60 mb-2">Role</p>
                      <p className="text-sm font-semibold text-primary">{project.role}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-secondary/60 mb-2">Duration</p>
                      <p className="text-sm font-semibold text-primary">{project.duration}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-secondary/60 mb-2">Status</p>
                      <p className="text-sm font-semibold text-[#18E0C4]">{project.status}</p>
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-wider text-secondary/60 font-semibold">Key Results</p>
                    <ul className="space-y-2">
                      {project.impact.map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-secondary">
                          <span className="text-[#18E0C4] font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-3 pt-4">
                    <p className="text-xs uppercase tracking-wider text-secondary/60 font-semibold">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ y: -2 }}
                          className="px-3.5 py-1.5 bg-[#18E0C4]/10 border border-[#18E0C4]/30 rounded-lg text-xs font-medium text-[#18E0C4] hover:border-[#18E0C4]/60 transition-colors"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
<div
  className="
    flex
    flex-wrap
    justify-start
    items-center
    gap-3
    pt-8
    border-t
    border-subtle/30
  "
>
  <ProjectActionButton
    href={project.demoUrl}
    icon={<ArrowRight size={16} />}
    label={
      project.demoUrl.includes("netlify")
        ? "View Live Demo"
        : "View Project"
    }
    isDisabled={demoDisabled}
  />

  <ProjectActionButton
    href={project.githubUrl}
    icon={<Code2 size={16} />}
    label="GitHub Repository"
    isDisabled={githubDisabled}
  />
</div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
