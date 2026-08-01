'use client'

import { ProjectCard } from './project-card'

const projects = [
  {
    title: 'Intelligent Document Q&A System',
    description: 'Built a RAG system that allows users to upload documents and ask questions. Uses LangChain with embeddings for semantic search and GPT-4 for intelligent responses.',
    technologies: ['LangChain', 'OpenAI', 'Pinecone', 'FastAPI', 'React'],
    category: 'RAG',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
  {
    title: 'Voice-Activated AI Assistant',
    description: 'A real-time voice assistant that transcribes speech, understands intent, and responds naturally. Integrated Whisper for transcription and multi-turn conversation memory.',
    technologies: ['Whisper', 'LangChain', 'TTS', 'WebSocket', 'Node.js'],
    category: 'Voice Agent',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
  {
    title: 'Fine-Tuned LLM for Code Generation',
    description: 'Custom language model fine-tuned on Python/JavaScript code using PyTorch. Achieves 92% accuracy on code completion tasks with context awareness.',
    technologies: ['PyTorch', 'Transformers', 'HuggingFace', 'Python', 'CUDA'],
    category: 'GenAI',
    links: {
      github: 'https://github.com',
    },
  },
  {
    title: 'Multi-Agent Autonomous System',
    description: 'Orchestrated multi-agent system where AI agents collaborate to solve complex tasks. Uses AutoGPT-style prompting with tool calling capabilities.',
    technologies: ['LangChain', 'GPT-4', 'Tool Calling', 'FastAPI', 'PostgreSQL'],
    category: 'GenAI',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
  {
    title: 'Sentiment Analysis Pipeline',
    description: 'Production-grade ML pipeline for real-time sentiment analysis. Uses BERT and achieves state-of-the-art results on customer feedback classification.',
    technologies: ['TensorFlow', 'BERT', 'Docker', 'AWS', 'Kubernetes'],
    category: 'ML',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
  {
    title: 'Semantic Search Engine',
    description: 'Built a semantic search engine using vector embeddings. Indexes millions of documents and retrieves semantically similar results using similarity metrics.',
    technologies: ['Weaviate', 'SBERT', 'Flask', 'Docker', 'Redis'],
    category: 'RAG',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
  {
    title: 'Real-time Speech Transcription',
    description: 'Developed a real-time transcription service using streaming Whisper API. Handles multiple audio formats with 95% accuracy in noisy environments.',
    technologies: ['Whisper', 'WebRTC', 'FastAPI', 'PostgreSQL', 'Redis'],
    category: 'Voice Agent',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
  {
    title: 'Knowledge Graph Builder',
    description: 'Automatically extracts entities and relationships from text using LLMs. Constructs knowledge graphs for semantic understanding and inference.',
    technologies: ['GPT-4', 'Neo4j', 'LangChain', 'FastAPI', 'GraphQL'],
    category: 'GenAI',
    links: {
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  },
]

export function PortfolioGrid() {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Featured Projects</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {projects.map((project, idx) => (
            <div key={idx} className="scroll-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
