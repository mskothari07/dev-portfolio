/** Deployment-time settings. */
export const config = {
  /** Resume file. Default expects public/Meet-Kothari-Resume.pdf. Override with VITE_RESUME_URL. */
  resumeUrl: import.meta.env.VITE_RESUME_URL ?? '/Meet-Kothari-Resume.pdf',
};
