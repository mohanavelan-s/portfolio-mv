export interface StackItem {
  name: string;
  level?: 'Core' | 'Proficient' | 'Familiar / Basic';
  description: string;
  featured?: boolean;
}

export interface StackCategory {
  id: string;
  category: string;
  subtitle: string;
  lead: string;
  items: StackItem[];
}

export const ENGINEERING_STACK: StackCategory[] = [
  {
    id: 'languages',
    category: 'Languages',
    subtitle: 'Core Systems & Foundations',
    lead: 'Primary focus on typed backend systems, data pipelines, and relational query design, backed by foundational systems knowledge.',
    items: [
      { name: 'Java', level: 'Core', description: 'Enterprise backend development, OOP design, Spring ecosystem, multi-threading, and typed domain logic.', featured: true },
      { name: 'Python', level: 'Core', description: 'Machine learning workflows, PyTorch model training, data transformations, and scripting utilities.', featured: true },
      { name: 'SQL', level: 'Core', description: 'Relational schema design, complex joins, subqueries, index optimization, and constraints.', featured: true },
      { name: 'C', level: 'Familiar / Basic', description: 'Memory management, pointer manipulation, and foundational computer science algorithms.' },
      { name: 'C++', level: 'Familiar / Basic', description: 'Object-oriented structures, Standard Template Library (STL), and algorithmic problem solving.' },
      { name: 'JavaScript', level: 'Familiar / Basic', description: 'Client-side scripting, asynchronous event handling, and ES6+ standards for web interfaces.' }
    ]
  },
  {
    id: 'backend',
    category: 'Backend & Architecture',
    subtitle: 'Services, APIs & Data Layer',
    lead: 'Disciplined server-side development focused on clean contracts, strict type safety, and robust authentication.',
    items: [
      { name: 'Spring Boot', level: 'Core', description: 'Production Java services, dependency injection, REST controllers, and clean multi-tier architectures.', featured: true },
      { name: 'REST APIs', level: 'Core', description: 'Standardized REST endpoints, HTTP status semantics, stateless JSON contracts, and webhook integration.', featured: true },
      { name: 'JDBC / JPA / Hibernate', level: 'Core', description: 'Relational data persistence, HikariCP connection pooling, Spring JdbcTemplate, and ORM mapping.', featured: true },
      { name: 'Spring Security', level: 'Core', description: 'Stateless JWT authentication filters, CORS handling, and role-based access control (RBAC).', featured: true }
    ]
  },
  {
    id: 'frontend',
    category: 'Frontend Engineering',
    subtitle: 'Interfaces & Interaction Design',
    lead: 'Building responsive, accessible web interfaces with clean layouts and zero visual clutter.',
    items: [
      { name: 'React', level: 'Core', description: 'Declarative component hierarchies, state management, custom hooks, and modern frontend architecture.', featured: true },
      { name: 'HTML', level: 'Core', description: 'Semantic document structure, accessibility standards, and clean DOM trees.', featured: true },
      { name: 'CSS & Tailwind', level: 'Core', description: 'Utility-first styling, fluid typography scales, responsive layouts, and modern CSS custom properties.', featured: true }
    ]
  },
  {
    id: 'databases',
    category: 'Databases & Storage',
    subtitle: 'Persistence, Schema Design & Auth',
    lead: 'Relational data modeling, ACID transactions, and managed cloud data stores.',
    items: [
      { name: 'PostgreSQL', level: 'Core', description: 'Primary relational datastore, schema normalization, constraint enforcement, and index tuning.', featured: true },
      { name: 'Supabase', level: 'Core', description: 'Cloud PostgreSQL with Row-Level Security (RLS) policies and authentication workflows.', featured: true },
      { name: 'MySQL', level: 'Core', description: 'Relational database schemas, InnoDB transactional engine, and SQL querying.', featured: true },
      { name: 'MongoDB', level: 'Proficient', description: 'Document-oriented collections, JSON querying, and flexible schema prototyping.' }
    ]
  },
  {
    id: 'ai-ml',
    category: 'AI / ML & Experimentation',
    subtitle: 'Deep Learning, NLP & Modeling',
    lead: 'Applied machine learning engineering focused on parameter efficiency, NLP understanding, and low-resource language tasks.',
    items: [
      { name: 'Machine Learning', level: 'Core', description: 'Supervised classification, regression, feature preprocessing, and cross-validation pipelines.', featured: true },
      { name: 'Natural Language Processing (NLP)', level: 'Core', description: 'Tokenization strategies, multi-class emotion classification, sentiment analysis, and Tamil NLP research.', featured: true },
      { name: 'Transformers', level: 'Core', description: 'Pre-trained attention architectures, sequence classification, and contextual representations.', featured: true },
      { name: 'BERT / DistilBERT', level: 'Core', description: 'Bidirectional encoder models, sequence classification fine-tuning, and compact inference.', featured: true },
      { name: 'LoRA / PEFT', level: 'Core', description: 'Parameter-Efficient Fine-Tuning using Low-Rank Adaptation matrices to optimize training compute and VRAM.', featured: true },
      { name: 'Data Visualization', level: 'Core', description: 'Diagnostic evaluation with Matplotlib, Seaborn, and Pandas for confusion matrices and loss curves.', featured: true }
    ]
  },
  {
    id: 'cloud-devops',
    category: 'Cloud, Tools & DevOps',
    subtitle: 'Deployment, Containers & Version Control',
    lead: 'Reliable tooling for version control, containerized deployment, and edge distribution.',
    items: [
      { name: 'Git', level: 'Core', description: 'Version control, branch management, collaborative workflows, and commit history tracking.', featured: true },
      { name: 'GitHub', level: 'Core', description: 'Repository hosting, collaborative code reviews, issue tracking, and automation.', featured: true },
      { name: 'Docker', level: 'Proficient', description: 'Containerized runtimes, Dockerfiles, reproducible environments, and local multi-service testing.', featured: true },
      { name: 'Vercel', level: 'Proficient', description: 'Edge CDN distribution, single-page application routing, and continuous Git deployment.', featured: true },
      { name: 'Railway', level: 'Proficient', description: 'Cloud container hosting for Spring Boot REST API services with automated health checks.', featured: true },
      { name: 'Google Cloud', level: 'Proficient', description: 'Cloud infrastructure foundations, IAM access, and Vertex AI exploration.', featured: true },
      { name: 'Cloudinary', level: 'Proficient', description: 'Asset management, automated CDN format optimization, and document storage.', featured: true }
    ]
  }
];
