export type ProjectGroup = 'product' | 'thesis' | 'hackathon';

export interface Project {
  id: string;
  title: string;
  type: string;
  /** Section on /projects. */
  group: ProjectGroup;
  /** Also shown on the home page. */
  featured?: boolean;
  description: string;
  techStack: string[];
  /** Path under public/assets/. Empty shows a text-only card. */
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
}
