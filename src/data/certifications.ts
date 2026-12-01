export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  period: string;
  description: string;
  focus: string[];
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'azure-ai-103',
    title: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate',
    issuer: 'Microsoft',
    badge: 'AI-103 (Ongoing)',
    period: 'Ongoing Preparation',
    description: 'Preparation for Azure AI developer certification. Focuses on planning and implementing Azure AI solutions, Azure OpenAI services, AI agent workflows, and cognitive search integration.',
    focus: ['Azure AI Services', 'Azure OpenAI', 'AI Agents', 'Vector Search & RAG']
  },
  {
    id: 'gcp-essentials',
    title: 'Google Cloud Platform Essentials',
    issuer: 'Google Cloud',
    badge: 'GCP Essentials (Ongoing)',
    period: 'Ongoing Learning',
    description: 'Foundational GCP infrastructure coursework: Compute Engine, Cloud Storage hierarchies, BigQuery analytics, and Vertex AI environment workflows.',
    focus: ['GCP Infrastructure', 'BigQuery', 'Vertex AI', 'Cloud Storage']
  },
  {
    id: 'cs50x',
    title: 'CS50x: Computer Science & AI',
    issuer: 'Harvard University / edX',
    badge: 'CS50x (Ongoing)',
    period: 'Ongoing Coursework',
    description: 'Algorithmic fundamentals and software engineering in C and Python: memory allocation, pointer manipulation, time complexity (Big-O), SQL normalization, and introductory machine learning.',
    focus: ['Algorithms & Data Structures', 'C / Memory Management', 'Python & SQL', 'AI Search & Heuristics']
  }
];
