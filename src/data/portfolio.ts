// src/data/portfolio.ts
// Single source of truth for all portfolio data

export const personalInfo = {
  name: "Dogga Pavan Sekhar",
  shortName: "Pavan",
  initials: "DPS",
  title: "AI Engineer",
  employmentStatus: "Not currently employed",
  email: "doggapavansekhar@gmail.com",
  phone: "+91-79891 78201",
  location: "India",
  github: "https://github.com/dpavansekhar",
  linkedin: "https://linkedin.com/in/dogga-pavan-sekhar",
  portfolio: "https://dogga-pavan-sekhar.vercel.app",
  tagline: "Building intelligent systems that matter.",
  summary:
    "AI & ML graduate with project, research, and prior professional experience across NLP, deep learning, computer vision, medical imaging, and data engineering. I build practical intelligent systems from complex data and workflows.",
  typingRoles: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Python Developer",
    "Deep Learning Enthusiast",
    "Generative AI Developer",
    "Data Science Enthusiast",
  ],
};

export const skills = [
  {
    category: "Programming",
    icon: "Code2",
    color: "#818cf8",
    items: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 80 },
      { name: "Java", level: 70 },
      { name: "C / C++", level: 68 },
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: "Brain",
    color: "#a78bfa",
    items: [
      { name: "Machine Learning", level: 92 },
      { name: "Deep Learning", level: 90 },
      { name: "NLP", level: 88 },
      { name: "Computer Vision", level: 86 },
      { name: "TensorFlow / Keras", level: 88 },
      { name: "Scikit-learn", level: 90 },
      { name: "Generative AI / LLMs", level: 82 },
    ],
  },
  {
    category: "Data Engineering",
    icon: "Database",
    color: "#38bdf8",
    items: [
      { name: "NumPy / Pandas", level: 92 },
      { name: "Data Pipelines", level: 82 },
      { name: "Power BI", level: 72 },
      { name: "Data Visualization", level: 80 },
      { name: "PostgreSQL", level: 75 },
    ],
  },
  {
    category: "Backend & APIs",
    icon: "Server",
    color: "#34d399",
    items: [
      { name: "REST APIs", level: 83 },
      { name: "FastAPI / Flask", level: 78 },
      { name: "Data Extraction & ETL", level: 80 },
      { name: "Web Scraping", level: 78 },
    ],
  },
  {
    category: "Tools & Cloud",
    icon: "Wrench",
    color: "#fb923c",
    items: [
      { name: "Git / GitHub", level: 88 },
      { name: "Linux", level: 75 },
      { name: "Docker", level: 65 },
      { name: "Google Colab", level: 90 },
      { name: "Jupyter Notebook", level: 92 },
      { name: "VS Code", level: 90 },
    ],
  },
];

export const experience = [
  {
    id: "ivp",
    company: "Indus Valley Partners",
    role: "Associate Solutions Engineer",
    type: "Full-time",
    duration: "Dec 2025 – Jul 2026",
    location: "India",
    color: "#818cf8",
    description:
      "Worked with IVP's flagship fintech products and enterprise clients, diagnosing technical challenges and supporting solutions across portfolio management and analytics.",
    responsibilities: [
      "Collaborated with clients to understand technical requirements and pain points",
      "Supported IVP product deployment and integration workflows",
      "Diagnosed and resolved client-side technical issues",
      "Connected engineering and client success teams",
    ],
    tech: ["Python", "SQL", "REST APIs", "Financial Analytics"],
  },
  {
    id: "arinova",
    company: "Arinova Studio",
    role: "Machine Learning Engineer",
    type: "Remote Contract",
    duration: "Nov 2025 – Dec 2025",
    location: "Remote",
    color: "#a78bfa",
    description:
      "Designed and developed intelligent NLP-powered chatbots and automated web-scraping pipelines integrated with neural networks for data extraction and analysis.",
    responsibilities: [
      "Built advanced NLP chatbots with contextual understanding",
      "Engineered web-scraping pipelines feeding neural network models",
      "Automated data extraction and transformation workflows",
      "Optimized model inference for production deployment",
    ],
    tech: ["Python", "NLP", "Neural Networks", "Web Scraping", "REST APIs"],
  },
  {
    id: "chi-dl",
    company: "Centre of Health and Innovations",
    role: "Deep Learning Engineer",
    type: "Offline",
    duration: "Sept 2025 – Nov 2025",
    location: "On-site",
    color: "#38bdf8",
    description:
      "Designed and optimized deep learning data pipelines for respiratory image analysis, handling large-scale preprocessing, model training, and structured data storage.",
    responsibilities: [
      "Designed end-to-end data pipelines for medical image analysis",
      "Implemented large-scale data preprocessing for respiratory scans",
      "Trained and evaluated deep learning models for clinical use",
      "Structured and stored analytics data in PostgreSQL",
    ],
    tech: ["Python", "TensorFlow", "Keras", "PostgreSQL", "Computer Vision", "Data Pipelines"],
  },
  {
    id: "guni",
    company: "Ganpat University (GUNI)",
    role: "Summer Research Intern",
    type: "Online – Research Center",
    duration: "May 2025 – July 2025",
    location: "Remote",
    color: "#34d399",
    description:
      "Conducted research on AI-driven medical imaging and developed automated data preparation workflows. Won 1st Prize in Final Presentations for innovative research and communication.",
    responsibilities: [
      "Researched AI applications in medical imaging",
      "Developed automated data preparation and augmentation workflows",
      "Collaborated on dataset integration and performance evaluation",
      "Presented research findings — awarded 1st Prize",
    ],
    tech: ["Python", "AI/ML", "Medical Imaging", "Data Preparation", "Research"],
  },
  {
    id: "chi-ml",
    company: "Centre of Health and Innovations",
    role: "Project Associate Intern",
    type: "Offline",
    duration: "Feb 2025 – Apr 2025",
    location: "On-site",
    color: "#fb923c",
    description:
      "Built and optimized machine learning pipelines for sepsis and osteoporosis prediction, implementing structured data transformations for model training and validation.",
    responsibilities: [
      "Built ML pipelines for sepsis prediction models",
      "Developed osteoporosis classification workflows",
      "Implemented structured data transformations for model training",
      "Validated model performance across clinical datasets",
    ],
    tech: ["Python", "Scikit-learn", "Data Transformation", "ML Pipelines", "Healthcare AI"],
  },
];

export const projects = [
  {
    id: "food-freshness",
    title: "Food Freshness Detection",
    subtitle: "Using ML & Computer Vision",
    description:
      "Classifies fruit images across five freshness levels using image augmentation, clustering, and CNNs. AlexNet with agglomerative clustering achieved 84% accuracy and an F1 score of 0.83.",
    tags: ["Computer Vision", "Deep Learning", "CNN", "Python"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["Python", "TensorFlow", "Keras", "AlexNet", "VGG16", "ResNet50", "OpenCV", "NumPy"],
    metrics: { accuracy: "84%", f1: "F1 0.83", models: "3 CNN architectures" },
    gradient: "from-violet-500/20 to-indigo-500/20",
    icon: "🍎",
    github: "https://github.com/dpavansekhar/Food-Freshness-Detection-Using-Deep-Learning",
    features: [
      "Multi-model CNN comparison (AlexNet, VGG16, ResNet50)",
      "K-means clustering for freshness grouping",
      "Real-time image classification",
      "84% accuracy on test dataset",
    ],
  },
  {
    id: "osteoporosis",
    title: "Osteoporosis Detection",
    subtitle: "Bone X-Ray Classification System",
    description:
      "Classifies knee X-rays as Normal, Osteopenia, or Osteoporosis using custom CNN and ensemble models, with 89% accuracy in the reported evaluation.",
    tags: ["Medical AI", "Computer Vision", "CNN", "Healthcare"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["Python", "TensorFlow", "Keras", "Custom CNN", "Ensemble Models", "NumPy", "Pandas"],
    metrics: { accuracy: "89%", classes: "3 categories", domain: "Medical AI" },
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: "🦴",
    github: "https://github.com/dpavansekhar/Osteoporosis-Detection-using-Machine-Learning",
    stars: 7,
    featured: true,
    features: [
      "Custom CNN architecture for bone analysis",
      "Ensemble model voting for accuracy boost",
      "3-class classification: Normal / Osteopenia / Osteoporosis",
      "Image preprocessing and model evaluation workflow",
    ],
  },
  {
    id: "skin-lesion",
    title: "Skin Lesion Detection",
    subtitle: "Explainable Deep Learning for Dermoscopic Images",
    description:
      "Explores dermoscopic lesion analysis with TransUNet, ResNet, and multiple-instance learning, using Grad-CAM to visualize image regions that influence model predictions.",
    tags: ["Medical AI", "Computer Vision", "Explainable AI", "Deep Learning"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["TransUNet", "ResNet", "Multiple Instance Learning", "Grad-CAM"],
    metrics: { approaches: "TransUNet + ResNet", explainability: "Grad-CAM" },
    gradient: "from-fuchsia-500/20 to-violet-500/20",
    icon: "🧬",
    github: "https://github.com/dpavansekhar/Skin-Lesion-Detection-Using-Deep-Learning",
    featured: true,
    features: [
      "Dermoscopic lesion image analysis",
      "Experiments with TransUNet and ResNet",
      "Multiple-instance learning",
      "Grad-CAM visual explanations",
    ],
  },
  {
    id: "voice-assistant",
    title: "Voice Assistant for Rural India",
    subtitle: "Semantic FAQ Retrieval System",
    description:
      "A voice-enabled assistant that matches spoken questions to relevant FAQs using Word2Vec and GloVe embeddings, with a Streamlit interface.",
    tags: ["NLP", "Voice AI", "Word2Vec", "GloVe"],
    category: ["AI", "NLP"],
    tech: ["Python", "Word2Vec", "GloVe", "NLP", "Speech Processing", "Semantic Search"],
    metrics: { type: "Semantic Retrieval", target: "Rural India", tech: "Word Embeddings" },
    gradient: "from-emerald-500/20 to-teal-500/20",
    icon: "🎙️",
    github: "https://github.com/dpavansekhar/Voice-Enabled-Assistance-for-Rural-India",
    features: [
      "Word2Vec and GloVe semantic embeddings",
      "Voice input → text → semantic matching",
      "Multi-language FAQ knowledge base",
      "Low-resource deployment optimization",
    ],
  },
  {
    id: "az-helper",
    title: "AZ Helper Chrome Extension",
    subtitle: "AI Coding Assistant",
    description:
      "A Chrome extension with an integrated AI chatbot to manage competitive programming queries, save code snippets, and maintain conversation history for developers.",
    tags: ["Chrome Extension", "AI Chatbot", "JavaScript", "LLM"],
    category: ["AI", "Web"],
    tech: ["JavaScript", "Chrome APIs", "AI/LLM", "HTML/CSS", "Local Storage"],
    metrics: { type: "Browser Extension", platform: "Chrome", use: "Dev Productivity" },
    gradient: "from-orange-500/20 to-amber-500/20",
    icon: "🧩",
    github: "https://github.com/dpavansekhar/AZ-Helper-Chrome-Extension",
    features: [
      "AI chatbot for competitive coding queries",
      "Snippet manager with search",
      "Persistent conversation history",
      "One-click query from any webpage",
    ],
  },
  // ── GitHub Projects ──────────────────────────────────────────────────────────
  {
    id: "ai-travel-planner",
    title: "AI-Powered Travel Planner",
    subtitle: "Gemini AI + Streamlit Web App",
    description:
      "A web-based travel planning app built with Streamlit and Google Gemini AI that generates personalized day-by-day itineraries based on user preferences — destination, budget, duration, and interests.",
    tags: ["Generative AI", "Gemini", "Streamlit", "Python"],
    category: ["AI", "Web"],
    tech: ["Python", "Streamlit", "Google Gemini AI", "Google AI Studio API"],
    metrics: { type: "Live Web App", ai: "Gemini AI", ui: "Streamlit" },
    gradient: "from-sky-500/20 to-blue-500/20",
    icon: "✈️",
    github: "https://github.com/dpavansekhar/AI-Powered-Travel-Planner",
    demo: "https://ai-powered-travel-planner-4ovwedhmtnnguoczingkhz.streamlit.app/",
    featured: true,
    features: [
      "Personalized itineraries via Google Gemini AI",
      "User inputs: destination, budget, duration, interests",
      "Top attractions, dining spots, and daily cost estimates",
      "Deployed live on Streamlit Cloud",
    ],
  },
  {
    id: "face-recognition-attendance",
    title: "Real-Time Face Recognition Attendance",
    subtitle: "Automated Attendance System",
    description:
      "A real-time face recognition system that automates attendance tracking by identifying faces from a webcam feed, logging entries with timestamps — eliminating manual attendance processes.",
    tags: ["Computer Vision", "Face Recognition", "OpenCV", "Python"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["Python", "OpenCV", "Face Recognition", "Jupyter Notebook", "NumPy", "Pandas"],
    metrics: { type: "Real-Time CV", stars: "1 ⭐", interface: "Webcam" },
    gradient: "from-pink-500/20 to-rose-500/20",
    icon: "📸",
    github: "https://github.com/dpavansekhar/Real-Time-Face-Recognition-Attendance-System",
    stars: 1,
    features: [
      "Real-time face detection and recognition from webcam",
      "Automatic attendance logging with timestamps",
      "Face encoding storage for known individuals",
      "CSV export for attendance records",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech – Computer Science & Engineering (AI & ML)",
    institution: "Manav Rachna University",
    location: "Faridabad",
    duration: "2022 – 2026",
    score: "CGPA: 9.07",
    icon: "🎓",
    highlight: true,
  },
  {
    degree: "Board of Intermediate Education",
    institution: "Sri Chaitanya Junior College",
    location: "Vijayawada, Andhra Pradesh",
    duration: "2020 – 2022",
    score: "96.2%",
    icon: "📚",
    highlight: false,
  },
  {
    degree: "Board of Secondary Education",
    institution: "Viswabharati High School (EM)",
    location: "Rajendranagar, Gudivada, AP",
    duration: "2019 – 2020",
    score: "100%",
    icon: "🏫",
    highlight: false,
  },
];

export const achievements = [
  {
    title: "Research Poster – SocProS 2025",
    description:
      "Presented SugarScope, a machine-learning diabetes detection project, as a poster at the 13th International Conference on Soft Computing for Problem Solving (SocProS 2025) at IIT Roorkee.",
    icon: "🧪",
    color: "#38bdf8",
    year: "2025",
  },
  {
    title: "1st Prize – GUNI SSRP Final Presentations",
    description:
      "Awarded 1st Prize during the research internship at Ganpat University for innovative AI research presentation and communication skills.",
    icon: "🥇",
    color: "#fbbf24",
    year: "2025",
  },
  {
    title: "120 Days of Coding – Certificate of Appreciation",
    description:
      "Received a Certificate of Appreciation from Manav Rachna University Coding Club for completing 120 consecutive days of coding, demonstrating consistency and problem-solving.",
    icon: "💻",
    color: "#818cf8",
    year: "2024",
  },
  {
    title: "Newsletter Editor – CST, Sciences & IQAC",
    description:
      "Served as Newsletter Editor for multiple university departments, designing and delivering 10+ newsletters, magazines, and flyers while maintaining university branding.",
    icon: "📰",
    color: "#34d399",
    year: "2023–2024",
  },
];

export const certifications = [
  {
    title: "Data Processing Specialist",
    issuer: "Aspiring Minds",
    url: "https://www.myamcat.com/certificate/31958449/data-processing-specialist/211",
    icon: "📊",
    color: "#818cf8",
  },
  {
    title: "Programming Foundations: Databases",
    issuer: "LinkedIn",
    url: "https://www.linkedin.com/learning/certificates/caadc4ddf7c05557837b9a8c3d1856d04f85a37989c750d42c4af67b9bb5792d",
    icon: "🗄️",
    color: "#38bdf8",
  },
  {
    title: "Relational Databases Essential Training",
    issuer: "LinkedIn",
    url: "https://www.linkedin.com/learning/certificates/b9cb27f7343064012441202aa5024f889f4fc00829c3b351584ec3ab72445255",
    icon: "🗄️",
    color: "#38bdf8",
  },
  {
    title: "Software Design: Developing Effective Requirements",
    issuer: "LinkedIn",
    url: "https://www.linkedin.com/learning/certificates/5aa07bea596ebe588c6a843b6a6da2ce178454122e57d48ed50b60bae627fb02",
    icon: "🧩",
    color: "#a78bfa",
  },
  {
    title: "Software Design: Modeling with UML",
    issuer: "LinkedIn",
    url: "https://www.linkedin.com/learning/certificates/1be4257036ff00c14373321d794522ed53224b65629e6804e2f4771a84bd0982",
    icon: "📐",
    color: "#a78bfa",
  },
  {
    title: "Simple Descriptive Statistics",
    issuer: "Skillsoft",
    url: "https://skillsoft.digitalbadges.skillsoft.com/b470267e-d136-47cf-8fe9-b4be639e7a72",
    icon: "📈",
    color: "#34d399",
  },
  {
    title: "Fusion Friday: Brew Your Code",
    issuer: "Coding Ninjas CUIET",
    url: "https://certificate.givemycertificate.com/c/cbd9ce64-b3db-4c3c-9d3e-6db2b5365b9a",
    icon: "💻",
    color: "#fb923c",
  },
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    icon: "🐍",
    color: "#818cf8",
    verified: true,
  },
  {
    title: "Python Fundamentals",
    issuer: "Infosys Springboard",
    icon: "📘",
    color: "#38bdf8",
    verified: true,
  },
  {
    title: "C Essential Training",
    issuer: "LinkedIn",
    url: "https://www.linkedin.com/learning/certificates/5d230bc829e3a9ced94c09197188a87e3aa2c5ba6e4cb7c17b94ae282b5dab2f",
    icon: "💻",
    color: "#38bdf8",
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "IBM",
    icon: "🧠",
    color: "#a78bfa",
    verified: true,
  },
];

export const stats = [
  { label: "Projects Built", value: 7, suffix: "+" },
  { label: "Roles & Internships", value: 5, suffix: "" },
  { label: "B.Tech CGPA", value: 9.07, suffix: "" },
  { label: "Board Score", value: 100, suffix: "%" },
];