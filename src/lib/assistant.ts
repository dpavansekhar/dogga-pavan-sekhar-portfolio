import {
  achievements,
  certifications,
  education,
  experience,
  personalInfo,
  projects,
  skills,
} from "@/data/portfolio";

export type PublicRepository = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
};

export type PublicGitHubProfile = {
  name: string | null;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  followers: number;
  publicRepositories: number;
  url: string;
};

export function createAssistantContext(
  repositories: PublicRepository[],
  githubProfile: PublicGitHubProfile | null
) {
  return JSON.stringify(
    {
      profile: {
        name: personalInfo.name,
        title: personalInfo.title,
        employmentStatus: personalInfo.employmentStatus,
        summary: personalInfo.summary,
        tagline: personalInfo.tagline,
        location: personalInfo.location,
        email: personalInfo.email,
        phone: personalInfo.phone,
        links: {
          portfolio: personalInfo.portfolio,
          resume: `${personalInfo.portfolio}/resume.pdf`,
          github: personalInfo.github,
          linkedin: personalInfo.linkedin,
        },
      },
      publicGitHubProfile: githubProfile,
      skills: skills.map(({ category, items }) => ({
        category,
        skills: items.map(({ name }) => name),
      })),
      experience: experience.map(
        ({ company, role, type, duration, location, description, responsibilities, tech }) => ({
          company,
          role,
          type,
          duration,
          location,
          description,
          responsibilities,
          technologies: tech,
        })
      ),
      projects: projects.map((project) => ({
        title: project.title,
        subtitle: project.subtitle,
        description: project.description,
        github: project.github,
        ...("demo" in project && project.demo ? { demo: project.demo } : {}),
        technologies: project.tech,
        metrics: project.metrics,
        features: project.features,
      })),
      education,
      achievements,
      certifications,
      publicGitHubRepositories: repositories.slice(0, 30),
    },
    null,
    2
  );
}

export function isSimpleGreeting(question: string) {
  return /^(hi|hello|hey|hiya|howdy|good morning|good afternoon|good evening)(?:\s+there)?[!.?,\s]*$/i.test(
    question.trim()
  );
}

export function isCurrentEmploymentQuestion(question: string) {
  const q = question.toLowerCase();
  return /\b(?:current|currently|now|at present)\b.{0,30}\b(?:job|role|employment|employer|work(?:ing)?|employed)\b|\b(?:job|role|employment|employer|work(?:ing)?|employed)\b.{0,30}\b(?:current|currently|now|at present)\b|\b(?:unemployed|not working)\b|\b(?:is|are)\s+(?:he|pavan|you)\s+(?:working|employed)\b|\b(?:does|do)\s+(?:he|pavan|you)\s+(?:work|have a job)\b/.test(
    q
  );
}

export function isEmploymentQuestion(question: string) {
  return (
    isCurrentEmploymentQuestion(question) ||
    /experience|work|job|career|company|intern/.test(question.toLowerCase())
  );
}

export function isProfileSummaryQuestion(question: string) {
  const q = question.toLowerCase();
  return (
    /\bwho is (?:pavan|he)\b|\babout (?:pavan|him|me)\b|\bsummary\b|\bbio\b|\bdescribe (?:pavan|him)\b/.test(
      q
    ) &&
    !/experience|work|job|career|company|intern/.test(q)
  );
}

export function createLocalAnswer(
  question: string,
  repositories: PublicRepository[],
  githubProfile: PublicGitHubProfile | null
) {
  const q = question.toLowerCase();
  const resumeUrl = `${personalInfo.portfolio}/resume.pdf`;
  const projectMatches = projects.filter((project) =>
    `${project.title} ${project.tags.join(" ")}`.toLowerCase().split(/\s+/).some(
      (term) => term.length > 3 && q.includes(term)
    )
  );

  if (isSimpleGreeting(question)) {
    return "Hi! I’m Pavan’s portfolio assistant. I can share a short bio, projects, experience, skills, education, GitHub details, or his resume. What would you like to know?";
  }

  if (/resume|cv\b/.test(q)) {
    return `You can view or download Pavan's resume here: ${resumeUrl}`;
  }

  if (isCurrentEmploymentQuestion(question)) {
    return `Pavan is ${personalInfo.employmentStatus.toLowerCase()}. His listed roles are previous experience, not a current position.`;
  }

  if (isProfileSummaryQuestion(question)) {
    return `${personalInfo.name} is an ${personalInfo.title} and a B.Tech CSE (AI & ML) graduate from Manav Rachna University, where he earned a 9.07 CGPA. His project work and prior professional experience span machine learning, deep learning, NLP, computer vision, and medical imaging. He is ${personalInfo.employmentStatus.toLowerCase()}. Explore his projects at ${personalInfo.portfolio} or view his resume at ${resumeUrl}.`;
  }

  if (/contact|email|phone|reach|connect/.test(q)) {
    return `You can contact Pavan at ${personalInfo.email} or ${personalInfo.phone}. His links: GitHub ${personalInfo.github} · LinkedIn ${personalInfo.linkedin}`;
  }

  if (/experience|work|job|career|company|intern/.test(q)) {
    const previousRoles = experience
      .map(
        (job) =>
          `${job.role} at ${job.company} (${job.duration}): ${job.description}`
      )
      .join("\n\n");
    return `Pavan is ${personalInfo.employmentStatus.toLowerCase()}. His previous roles include:\n${previousRoles}`;
  }

  if (/linkedin/.test(q)) {
    return `Pavan's LinkedIn profile is here: ${personalInfo.linkedin}. This site does not sync LinkedIn automatically; profile details shown here are maintained from curated information.`;
  }

  if (/github|repos?\b|repositories\b|repository\b/.test(q)) {
    if (repositories.length > 0) {
      const repoList = repositories
        .slice(0, 10)
        .map((repo) => `- ${repo.name}${repo.language ? ` (${repo.language})` : ""}: ${repo.url}`)
        .join("\n");
      const profileLine = githubProfile
        ? `His public profile has ${githubProfile.publicRepositories} repositories and ${githubProfile.followers} followers.`
        : "";
      return `Here are some of Pavan's public GitHub repositories:\n${repoList}\n\n${profileLine} See the full profile at ${personalInfo.github}.`;
    }

    return `Visit Pavan's GitHub profile to browse his public repositories: ${personalInfo.github}`;
  }

  if (projectMatches.length > 0) {
    return projectMatches
      .slice(0, 3)
      .map(
        (project) =>
          `${project.title}: ${project.description} Code: ${project.github}${"demo" in project && project.demo ? ` · Demo: ${project.demo}` : ""}`
      )
      .join("\n\n");
  }

  if (/project|built|portfolio work/.test(q)) {
    return projects
      .map((project) => `${project.title}: ${project.description} Code: ${project.github}`)
      .join("\n\n");
  }

  if (/skill|technology|tech stack|programming|language/.test(q)) {
    return skills
      .map(({ category, items }) => `${category}: ${items.map(({ name }) => name).join(", ")}`)
      .join("\n");
  }

  if (/education|degree|university|college|cgpa|academic/.test(q)) {
    return education
      .map(
        ({ degree, institution, duration, score }) =>
          `${degree} — ${institution}, ${duration}${score ? ` (${score})` : ""}`
      )
      .join("\n");
  }

  if (/achievement|award|certification|certificate/.test(q)) {
    const awards = achievements.map(
      ({ title, description, year }) => `${title} (${year}): ${description}`
    );
    const credentials = certifications.map(({ title, issuer }) => `${title} — ${issuer}`);
    return `Achievements:\n${awards.join("\n")}\n\nCertifications:\n${credentials.join("\n")}`;
  }

  return `I can answer from Pavan's profile, projects, skills, education, previous experience, and public GitHub repositories. Try asking about a project, his employment status, experience, skills, education, GitHub, or resume. You can also view the resume here: ${resumeUrl}`;
}
