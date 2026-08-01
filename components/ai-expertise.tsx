'use client';

import { motion } from 'framer-motion';

const expertise = [
  { title: 'Computer Vision', description: 'Image classification, object detection, semantic segmentation' },
  { title: 'Natural Language Processing', description: 'Text analysis, sentiment analysis, information extraction' },
  { title: 'Deep Learning', description: 'Neural networks, CNNs, RNNs, Transformers' },
  { title: 'Machine Learning', description: 'Regression, classification, clustering, anomaly detection' },
  { title: 'Large Language Models', description: 'GPT integration, fine-tuning, prompt engineering' },
  { title: 'RAG Systems', description: 'Retrieval-augmented generation, vector search, context retrieval' },
  { title: 'LangGraph', description: 'Multi-agent workflows, stateful agents, tool orchestration' },
  { title: 'AI Agents', description: 'Autonomous agents, reasoning loops, decision making' },
  { title: 'FastAPI', description: 'High-performance API development, async operations' },
  { title: 'Vector Databases', description: 'Pinecone, Weaviate, FAISS, similarity search' },
  { title: 'Model Deployment', description: 'TensorFlow Serving, ONNX, containerization' },
  { title: 'MLOps', description: 'Model versioning, monitoring, continuous training' },
];

export function AIExpertise() {
  return (
    <section className="section-spacing bg-dark border-t border-subtle">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20 max-w-2xl"
        >
          <h2 className="text-section-title text-primary mb-4">AI Expertise</h2>
          <p className="text-body-lg text-secondary">
            Deep specialization across the AI/ML stack with production deployment experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              viewport={{ once: true, margin: '-100px' }}
              className="group"
            >
              <div className="glass-card p-6 rounded-2xl border border-subtle hover:border-[#18E0C4]/50 transition-all h-full">
                <h3 className="text-accent font-semibold mb-3 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
