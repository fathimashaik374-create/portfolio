import { PortfolioData } from "@/types/portfolio";

/**
 * Centralized editable portfolio configuration.
 * Update personal details, links, projects, certifications, or resume path here.
 */
export const portfolioData: PortfolioData = {
  personal: {
    displayName: "Fathima Shaik",
    legalName: "Shaik Fathimabi",
    initials: "FS",
    headline: "Aspiring Data Analyst | Python | SQL | Data Analytics",
    careerGoal: "Data Analyst / Data Processing",
    heroGreeting: "Hi, I'm Fathima Shaik.",
    heroIntro:
      "Motivated MCA graduate passionate about transforming raw data into clean, structured, and meaningful insights using Python, SQL, and analytical thinking to support data-driven decisions.",
    availabilityBadge: "Open to Entry-Level Data Analyst & Data Processing Roles",
    location: "India",
    // Add your photo inside public/images/profile.jpg and set "/images/profile.jpg" below
    profileImage: "",
    // Drop your PDF inside public/resume/Fathima_Shaik_Resume.pdf to enable instant download
    resumeFilePath: "/resume/Fathima_Shaik_Resume.pdf",
    resumeFileName: "Fathima_Shaik_Resume.pdf",
  },
  contact: {
    email: "fathimashaik374@gmail.com",
    phone: "+91 7416471016",
    githubUrl: "https://github.com/fathimashaik374-create",
    githubHandle: "fathimashaik374-create",
    linkedinUrl: "https://www.linkedin.com/in/fathima-shaik-0b04b03a0",
    linkedinHandle: "fathima-shaik-0b04b03a0",
  },
  about: {
    summary:
      "Motivated MCA graduate seeking an entry-level Data Analyst position. Skilled in Python, SQL, data cleaning, and data analysis, and eager to apply technical knowledge and problem-solving skills to support business decisions.",
    paragraphs: [
      "I am a Master of Computer Applications (MCA) graduate from Rise Krishna Sai Prakasam Group of Institutions (Class of 2026) with a strong foundation in data analytics, data processing, and structured problem-solving.",
      "I enjoy working through the full lifecycle of data preparation—cleaning messy datasets, writing clear SQL queries, exploring distributions with Python, Pandas, and NumPy, and presenting findings through crisp visualizations.",
      "Eager to learn from experienced teams and contribute reliably to real-world analytics pipelines, reporting workflows, and business decision support.",
    ],
    softSkills: [
      "Problem-Solving",
      "Analytical Thinking",
      "Critical Thinking",
      "Time Management",
    ],
    focusPillars: [
      {
        title: "Data Cleaning & Processing",
        description:
          "Structuring raw datasets, handling missing values, and preparing reliable data ready for analysis.",
      },
      {
        title: "Exploratory Data Analysis",
        description:
          "Uncovering patterns and trends using Python, Pandas, NumPy, Matplotlib, and Seaborn.",
      },
      {
        title: "SQL & Relational Data",
        description:
          "Querying, joining, and organizing structured datasets cleanly with SQL and MySQL.",
      },
    ],
  },
  skills: [
    {
      id: "programming",
      title: "Programming",
      description: "Core languages for data scripting and querying",
      items: ["Python", "SQL"],
    },
    {
      id: "data-analysis",
      title: "Data Analysis",
      description: "Wrangling, transforming, and preparing datasets",
      items: ["Pandas", "NumPy", "Data Cleaning"],
    },
    {
      id: "visualization",
      title: "Visualization",
      description: "Communicating trends and patterns clearly",
      items: ["Matplotlib", "Seaborn"],
    },
    {
      id: "machine-learning",
      title: "Machine Learning",
      description: "Building and evaluating predictive models",
      items: ["Scikit-learn", "Feature Engineering"],
    },
    {
      id: "database",
      title: "Database",
      description: "Structured storage and relational querying",
      items: ["MySQL"],
    },
    {
      id: "tools",
      title: "Tools",
      description: "Version control and interactive analysis notebooks",
      items: ["Git", "GitHub", "Jupyter Notebook"],
    },
  ],
  projects: [
    {
      id: "predictive-web-navigation",
      title: "Predictive Web Navigation Profiling Based on Browsing Patterns",
      description:
        "Analyzed historical web browsing patterns to understand user navigation behavior and preferences. Used data preprocessing, feature extraction, and machine learning techniques to identify navigation behavior and predict likely next browsing activities.",
      highlights: [
        "Cleaned and preprocessed historical browsing sequence records for consistent feature extraction.",
        "Engineered behavioral features to capture navigation transitions and recurring user preferences.",
        "Applied machine learning techniques in Jupyter Notebook with MySQL-backed data workflows to predict next browsing activities.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "NumPy",
        "Pandas",
        "MySQL",
        "Jupyter Notebook",
      ],
      githubUrl:
        "https://github.com/fathimashaik374-create/PREDICTIVE-WEB-NAVIGATION-PROFILING-BASED-ON-BROWSING-PATTERNS",
      featured: true,
      isPlaceholder: false,
      statusLabel: "Featured MCA Project",
    },
    {
      id: "future-project-eda",
      title: "Upcoming Project: Exploratory Data Analysis & SQL Reporting",
      description:
        "Reserved slot for an upcoming data cleaning, SQL querying, and visual analytics case study. Add repository details and findings in src/data/portfolio.ts once completed.",
      highlights: [
        "Planned focus: Raw dataset cleaning, SQL KPI aggregation, and visual storytelling.",
      ],
      technologies: ["Python", "SQL", "Pandas", "Matplotlib", "Seaborn"],
      featured: false,
      isPlaceholder: true,
      statusLabel: "Future Project Placeholder",
    },
    {
      id: "future-project-processing",
      title: "Upcoming Project: Data Processing & Feature Pipeline",
      description:
        "Reserved slot for an upcoming data preprocessing and predictive modeling workflow. Update src/data/portfolio.ts with live documentation and GitHub link when ready.",
      highlights: [
        "Planned focus: Automated data validation, feature engineering, and model evaluation.",
      ],
      technologies: ["Python", "NumPy", "Scikit-learn", "MySQL"],
      featured: false,
      isPlaceholder: true,
      statusLabel: "Future Project Placeholder",
    },
  ],
  education: [
    {
      id: "mca-2026",
      degree: "Master of Computer Applications (MCA)",
      shortDegree: "MCA",
      institution: "Rise Krishna Sai Prakasam Group of Institutions",
      period: "2024 – 2026",
      graduationYear: "2026",
      focusAreas: [
        "Data Analytics & Machine Learning",
        "Database Management Systems (MySQL)",
        "Python Programming & Data Structures",
        "Software Engineering & Problem-Solving",
      ],
    },
  ],
  experience: [
    {
      id: "academic-data-analytics",
      role: "MCA Academic & Practical Data Analytics Training",
      organization: "Rise Krishna Sai Prakasam Group of Institutions",
      period: "2024 – 2026",
      type: "Academic & Practical Learning",
      description:
        "Completed hands-on academic coursework and project work focused on Python data processing, relational databases with MySQL, exploratory analysis using Pandas and NumPy, and predictive modeling on historical browsing datasets.",
      tags: ["Python", "SQL", "Data Cleaning", "Pandas", "Jupyter Notebook"],
      isPlaceholder: false,
    },
    {
      id: "internship-slot",
      role: "Data Analyst / Data Processing Internship",
      organization: "Future Internship / Industry Experience Slot",
      period: "Available Now",
      type: "Placeholder for Upcoming Experience",
      description:
        "Actively seeking an entry-level Data Analyst, Data Processing, or Analytics Internship opportunity. Once completed, internship responsibilities and outcomes can be added directly in src/data/portfolio.ts.",
      tags: ["Open to Opportunities", "Entry-Level Ready"],
      isPlaceholder: true,
    },
  ],
  certifications: [
    {
      id: "smart-bridge-mern",
      title: "Full Stack Development (MERN)",
      issuer: "Smart Bridge Educational Services Pvt. Ltd.",
      credentialUrl: "https://bit.ly/3XdBkul",
      category: "Verified Certificate",
      isPlaceholder: false,
      note: "Completed technical certification demonstrating software and database fundamentals.",
    },
    {
      id: "cert-placeholder-analytics",
      title: "Data Analytics / Python Certificate Placeholder",
      issuer: "Add Issuing Organization",
      category: "Future Certificate Slot",
      isPlaceholder: true,
      note: "Space reserved to showcase upcoming Data Analysis, Pandas, or Python certification details and credential link.",
    },
    {
      id: "cert-placeholder-sql",
      title: "SQL / Database Management Certificate Placeholder",
      issuer: "Add Issuing Organization",
      category: "Future Certificate Slot",
      isPlaceholder: true,
      note: "Space reserved to showcase upcoming SQL, MySQL, or BI visualization credentials.",
    },
  ],
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ],
};
