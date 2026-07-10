export type SkillGroup = {
  label: string;
  items: string[];
};

export type Project = {
  index: string;
  title: string;
  tag: string;
  tagType: "default" | "work";
  description: string;
  stack: string[];
};

export type ExperienceItem = {
  date: string;
  role: string;
  company: string;
  description: string;
};

export type EducationItem = {
  school: string;
  degree: string;
  stats: { label: string; value: string }[];
};

export type ContactLink = {
  label: string;
  href: string;
};
