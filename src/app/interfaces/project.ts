export type ProjectGroup = 'product' | 'thesis' | 'hackathon';

export interface Project {
  id: string;
  title: string;
  type: string;
  /** Section on /projects. */
  group: ProjectGroup;
  description: string;
  techStack: string[];
  /** Path under public/assets/. Empty shows a text-only card. */
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  /** The live link is a product site, not a demo: changes the button label. */
  liveIsSite?: boolean;
  caseStudyUrl?: string;
}
