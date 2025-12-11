export type Role = "seeker" | "employer" | "both";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  title?: string;
  company?: string;
  avatar?: string;
  bio?: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  postedAt: string; // ISO date
  salary?: string;
  description: string;
  tags?: string[];
  applicants?: Applicant[];
};

export type Applicant = {
  id: string;
  userId: string;
  name: string;
  appliedAt: string;
  status: "applied" | "reviewing" | "interview" | "offered" | "rejected";
};
