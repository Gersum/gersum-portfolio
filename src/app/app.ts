import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  personalInfo = {
    name: 'Gersum Asfaw Kifle',
    role: 'AI Agent & Systems Engineer | Lead QA Engineer',
    location: 'Addis Ababa, Ethiopia',
    website: 'gersum-portfolio.vercel.app',
    phone: '+251923367623',
    linkedin: 'https://www.linkedin.com/in/gersum-asfaw-a7775057/',
    github: 'https://github.com/Gersum'
  };

  summary = `Senior Systems & AI Agent Engineer with 6+ years of professional experience spanning AI agent orchestration, telecom Business Support Systems (BSS), cloud integration, and autonomous quality engineering. Proven expertise in building production-ready multi-agent swarms (LangGraph, MCP), enterprise hybrid RAG platforms, and self-healing test automation frameworks. Master’s degree in Software Engineering with a strong track record of merging deep learning research with production-grade system design.`;

  skills = [
    {
      category: 'AI Agents & Orchestration',
      items: ['Multi-Agent Swarm Architectures', 'LangGraph', 'Model Context Protocol (MCP)', 'Playwright Automation', 'Self-Healing Systems', 'Auto-Patching Loops']
    },
    {
      category: 'RAG & Vector Search',
      items: ['Hybrid Retrieval (BM25 + Dense Vectors)', 'Reciprocal Rank Fusion (RRF)', 'Query Expansion (HyDE/Multi-Query)', 'Ollama', 'FAISS', 'Anti-Hallucination Guardrails']
    },
    {
      category: 'Frontend Development',
      items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5 / CSS3']
    },
    {
      category: 'Software Engineering & Cloud',
      items: ['Python (3.12+)', '.NET', 'FastAPI', 'Node.js', 'PostgreSQL', 'SQLite', 'MongoDB', 'DuckDB', 'Docker', 'Kubernetes', 'Azure Cloud']
    },
    {
      category: 'Testing & Security',
      items: ['API & Microservice Validation', 'Penetration Testing (Burp Suite, Metasploit)', 'AST Code Analysis (Tree-sitter, sqlglot)', 'Playwright', 'PyTest']
    }
  ];

  experience = [
    {
      company: '10 Academy',
      role: 'AI Agent & Evaluation Engineer',
      location: 'Addis Ababa, Ethiopia',
      period: 'Feb 2026 – Present',
      achievements: [
        'Multi-Agent Swarm Architecture: Designed and built Project Chimera (Automaton Auditor), a Fan-Out / Fan-In LangGraph swarm replacing single-prompt LLM chains with parallel AST detective nodes and a deterministic Python Chief Justice node enforcing fact supremacy over LLM outputs.',
        'Autonomous AI QA Swarm Engine: Architected an end-to-end self-healing QA testing framework using Playwright and MCP tools. Implemented real-time DOM selector fallbacks (CSS → ARIA → Text → XPath) and a secondary LangGraph repair loop that auto-patches broken test specs from stack traces.',
        'Multi-DB MCP Routing Engine: Built DataAgentBench (The Oracle Forge), injecting a 3-layer context engine (schemas, domain rules, memory logs) to route natural language queries dynamically across PostgreSQL, MongoDB, SQLite, and DuckDB via MCP.',
        'Enterprise RAG Engineering: Built the Doc Refinery Platform (DRP) for Safaricom BSS documentation—featuring heading-aware chunking, hybrid BM25 + dense vector retrieval fused via Reciprocal Rank Fusion (RRF), and post-synthesis lexical grounding to eliminate hallucinations.',
        'Cost-Gated Document Pipelines: Developed a 5-stage document intelligence refinery with confidence-gated switches, cascading digital/scanned PDFs from free text parsers to Vision LLMs only when confidence metrics drop below 0.85.'
      ]
    },
    {
      company: 'Safaricom Ethiopia',
      role: 'Lead Software Quality Assurance Engineer',
      location: 'Addis Ababa, Ethiopia',
      period: 'Past Experience',
      achievements: [
        'Led end-to-end QA, performance, and automation strategies across telecom Business Support Systems (BSS), CRM, Case Management, and billing platforms.',
        'Architected scalable automated testing suites integrated into CI/CD pipelines, driving high release stability across critical enterprise systems.',
        'Oversaw API validation, integration compliance, and cloud-native service reliability.'
      ]
    },
    {
      company: 'Information Network Security Administration (INSA)',
      role: 'Exploit Researcher',
      location: 'Addis Ababa, Ethiopia',
      period: 'Past Experience',
      achievements: [
        'Conducted vulnerability research, penetration testing, and security auditing using tools like Burp Suite and Metasploit to strengthen national software infrastructure.'
      ]
    },
    {
      company: 'Awash International Bank',
      role: 'Digital Channels Officer',
      location: 'Addis Ababa, Ethiopia',
      period: 'Past Experience',
      achievements: [
        'Managed operational support, security compliance, and testing for digital banking channels and core banking services.'
      ]
    }
  ];

  awards = [
    {
      title: '1st Place Winner — Cursor AI Hackathon Ethiopia',
      date: 'July 2026',
      description: 'Co-developed TENAx, an Amharic-speaking, voice-first chronic care management platform for patients with diabetes and hypertension featuring spoken AI coaching and 90-day clinical summaries.'
    },
    {
      title: 'MSc. Research — Proactive Crop Disease Prediction',
      date: '',
      description: 'Implemented a Bi-Directional LSTM (Bi-LSTM) model forecasting ginger bacterial wilt prior to infection using NASA microclimate data, achieving 96.08% accuracy and 97.7% precision.'
    },
    {
      title: 'Agricultural Sensory Grid (ASG)',
      date: '',
      description: 'Full-stack MEAN platform integrating real-time regional weather mapping, soil pH machine-learning crop recommendations, and national yield estimation.'
    }
  ];

  education = [
    {
      degree: 'MSc in Software Engineering',
      institution: 'Addis Ababa Science and Technology University',
      details: 'Thesis: Proactive Plant Disease Prediction Using Deep Neural Networks & Microclimate Analytics'
    },
    {
      degree: 'BSc in Software Engineering',
      institution: 'Addis Ababa Science and Technology University',
      details: ''
    },
    {
      degree: 'Microsoft Certified: Azure Cloud & AI Fundamentals',
      institution: '',
      details: ''
    }
  ];
}
