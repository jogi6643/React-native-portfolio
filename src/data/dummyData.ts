import { UserProfile,AboutData, Blog,ResumeData} from "../types";
export const dummyUserProfile: UserProfile = {
  name: "Faisal Ansari",
  title: "DevOps Engineer",
  phone: "+91 8700488718",
  birthDate: "March 16, 1993",
  address: "Delhi NCR, India",
  email: "faisalansari4696",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
};

// About data with exact skills from your design
export const dummyAboutData: AboutData = {
  description: "A highly passionate and skilled DevOps, SRE, and Cloud Engineer with a robust background in infrastructure provisioning, automation, and monitoring. Certified as a Google Cloud Associate Cloud Engineer and AWS Certified Cloud Practitioner, I bring a wealth of experience in utilizing industry-leading tools and platforms.",
  skills: [
    {
      id: '1',
      color: 'brown',
      title: 'Cyber Security',
      content: 'Cyber Security is the practice of protecting computer systems, networks, and digital data from unauthorized access, damage, or theft. It involves a combination of technologies, processes, and best practices designed to safeguard sensitive information and ensure the confidentiality, integrity, and availability of data.',
      icon: '🔒'
    },
    {
      id: '2',
      color: 'pink',
      title: 'AWS (Amazon Web Services)',
      content: 'AWS is a comprehensive and widely adopted cloud computing platform offered by Amazon. It provides on-demand access to compute power, storage, databases, machine learning, and other cloud services, helping businesses scale and grow efficiently. AWS supports flexible pay-as-you-go pricing and includes core services like EC2 (virtual servers), S3 (storage), RDS (relational databases), Lambda (serverless functions), and more. It\'s known for reliability, scalability, and a broad global infrastructure.',
      icon: '☁️'
    },
    {
      id: '3',
      color: 'green',
      title: 'Microsoft Azure',
      content: 'Microsoft Azure is a cloud computing platform developed by Microsoft that offers a wide range of cloud services, including computing, analytics, databases, networking, and storage. Azure integrates well with Microsoft\'s enterprise ecosystem like Office 365, Active Directory, and Windows Server. Azure is widely used by organizations for building, testing, deploying, and managing applications across a global network of data centers. It supports hybrid cloud models and strong enterprise-grade security.',
      icon: '⚡'
    },
    {
      id: '4',
      color: 'purple',
      title: 'Kubernetes',
      content: 'Kubernetes (often abbreviated as K8s) is an open-source container orchestration platform that automates the deployment, scaling, and management of containerized applications. Originally developed by Google and now maintained by the Cloud Native Computing Foundation (CNCF), Kubernetes helps organizations run containers (like Docker) reliably in production environments.',
      icon: '🎯'
    }
  ]
};


// Blog posts data matching your design
export const dummyBlogPosts: Blog[] = [
  {
    id: '1',
    title: 'Getting Started with Next.js',
    date: '2 • photo',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=400&h=200&fit=crop',
    description: 'Learn how to build modern web applications with Next.js framework.'
  },
  {
    id: '2',
    title: 'Vercel is the official hosting platform for Next.js apps. You can deploy with one click...',
    date: '01-08-2025 • iOS',
    category: 'Deployment',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop',
    description: 'Complete guide to deploying Next.js applications on Vercel platform.'
  },
  {
    id: '3',
    title: 'Deploying on Vercel',
    date: '02-08-2025 • Server',
    category: 'DevOps',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop',
    description: 'Step by step guide for deploying applications on Vercel.'
  },
  {
    id: '4',
    title: 'Getting Started with AWS',
    date: '03-08-2025 • AWS',
    category: 'Cloud',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop',
    description: 'Introduction to Amazon Web Services and cloud computing basics.'
  }
];

// Resume data
export const dummyResumeData: ResumeData = {
  summary: "Senior Software Engineer with 7+ years of experience in backend development, cloud infrastructure, and scalable system design. Proficient in PHP/Laravel, Redis, AWS, and microservices, with a proven record of building high-performance platforms for government and enterprise clients.",
  experience: [
    {
      id: '1',
      position: 'Senior DevOps Engineer',
      company: 'Tech Solutions Inc.',
      duration: '2022 - Present',
      description: 'Leading cloud infrastructure and automation initiatives using AWS, Kubernetes, and Terraform.'
    },
    {
      id: '2',
      position: 'Cloud Engineer',
      company: 'Digital Innovations Ltd.',
      duration: '2020 - 2022',
      description: 'Managed cloud migrations and implemented CI/CD pipelines for enterprise applications.'
    },
    {
      id: '3',
      position: 'DevOps Engineer',
      company: 'StartupTech',
      duration: '2018 - 2020',
      description: 'Built and maintained development and production environments using Docker and AWS.'
    }
  ],
  education: [
    {
      id: '1',
      degree: 'Bachelor of Technology',
      institution: 'Delhi University',
      year: '2015'
    }
  ],
  skills: [
    'AWS (EC2, S3, RDS, Lambda)',
    'Kubernetes & Docker',
    'Terraform & Ansible',
    'CI/CD (Jenkins, GitLab)',
    'Monitoring (Prometheus, Grafana)',
    'Linux Administration',
    'Python & Bash Scripting',
    'Microservices Architecture'
  ]
};