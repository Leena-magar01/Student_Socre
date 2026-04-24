// Types for the Smart Student Competency Analysis System

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: "student" | "admin";
  photoURL?: string;
  college?: string;
  createdAt: string;
}

export interface AcademicData {
  cgpa: number;        // 0-10
  tenth: number;       // 0-100
  twelfth: number;     // 0-100
}

export interface SkillsData {
  dsaRating: number;       // 0-5 (star rating)
  webDevLevel: number;     // 0-5
  projectsCount: number;   // 0-20+
  languages: string[];     // programming languages
}

export interface ExtracurricularData {
  hackathons: number;        // count
  leadershipRoles: number;   // count
  certifications: number;    // count
  internships: number;       // count
}

export interface ScoreBreakdown {
  academicScore: number;
  skillsScore: number;
  extracurricularScore: number;
  totalScore: number;
  grade: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface StudentProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  college: string;
  department: string;
  semester: string;
  academic: AcademicData;
  skills: SkillsData;
  extracurricular: ExtracurricularData;
  score: ScoreBreakdown;
  submittedAt: string;
  updatedAt: string;
}

export interface FormStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface AnalyticsData {
  totalStudents: number;
  averageScore: number;
  placementReady: number;
  needsImprovement: number;
  departmentBreakdown: Record<string, number>;
  scoreDistribution: { range: string; count: number }[];
  topPerformers: StudentProfile[];
}
