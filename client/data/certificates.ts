import { Certificate } from "../types/portfolio.types";

export const CERTIFICATES_DATA: Certificate[] = [
  {
    id: 1,
    title: "IBM AI Engineering",
    issuer: "IBM · Coursera",
    year: "Jul 2026",
    category: "AI · 13 Courses",
    description:
      "Issued 31 Jul 2026, signed Rav Ahuja (IBM Skills Network). Per the certificate: trained to train, develop, fine-tune and deploy deep learning models including LLMs; supervised and unsupervised learning in Python; neural networks in Keras, PyTorch and TensorFlow; transfer learning for NLP with LangChain, Hugging Face and PyTorch covering GPT, LLaMA and BERT; plus a LangChain + RAG project. Online program only — no degree, grades or academic credit.",
    credentialUrl: "https://www.coursera.org/verify/professional-cert/5G5AIXVLQE5I",
    image: "/imgOrIcon/certificates/ibm-ai-engineering.png",
    skills: ["Python", "scikit-learn", "Keras", "TensorFlow", "PyTorch", "Transformers", "RAG", "LangChain", "Hugging Face"]
  },
  {
    id: 2,
    title: "IBM RAG and Agentic AI",
    issuer: "IBM · Coursera",
    year: "Jul 2026",
    category: "AI · 10 Courses",
    description:
      "Issued 30 Jul 2026, signed Antonio Cangiano (IBM Skills Network). Per the certificate: RAG, agentic and multimodal applications; prompts, function calling and LangChain orchestration; autonomous/collaborative agents with memory, feedback and chaining; API/tool integration with multi-step reasoning; multi-agent architectures with CrewAI and LangGraph. Online program only — no degree, grades or academic credit.",
    credentialUrl: "https://www.coursera.org/verify/professional-cert/FMU1MWJBEAGV",
    image: "/imgOrIcon/certificates/ibm-rag-agentic-ai.png",
    skills: ["LangChain", "LangGraph", "RAG", "Vector Databases", "CrewAI", "MCP", "Multimodal AI", "Prompt Engineering", "Tool Calling"]
  },
  {
    id: 3,
    title: "AI Agent Developer",
    issuer: "Vanderbilt University · Coursera",
    year: "Jul 2026",
    category: "AI · 6 Courses",
    description:
      "Issued 27 Jul 2026, Dr. Jules White (Vanderbilt Computer Science). Per the certificate: design, build and deploy tool-using AI agents in Python with prompt engineering and generative AI; agent architecture, memory systems, custom GPT development and trustworthy-AI practice for real-world problems. Online program only — no degree, grades or academic credit.",
    credentialUrl: "https://www.coursera.org/verify/specialization/1DR2AQ5B47Y4",
    image: "/imgOrIcon/certificates/vanderbilt-ai-agent-developer.png",
    skills: ["Python", "AI Agents", "Tool Calling", "Memory Systems", "Custom GPTs", "Prompt Engineering", "Prompt Patterns", "OpenAI API", "Responsible AI"]
  },
  {
    id: 4,
    title: "EPRT | 513 / 700",
    issuer: "Telkom University",
    year: "Jan 2026",
    category: "Language",
    credentialId: "No. 1585/SPI3-A/BHS/2026",
    validUntil: "Valid until 19 Jan 2028",
    description:
      "EPrT at Telkom University Language Center, Bandung 19 Jan 2026, signed Rika Yuliant: Listening 52, Grammar 53, Reading 49, total 513 of 700. Per the attached CEFR table that is B1 (460–540): clear standard input on familiar matters, simple connected text, everyday work/travel communication. Not B2 professional proficiency, not teaching or translation.",
    image: "/imgOrIcon/certificates/eprt-telkom.png",
    skills: ["English B1", "Technical Reading", "Academic Listening"]
  }
];
