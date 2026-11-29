export type Project = {
  id: string;
  name: string;
  description: string | null;
  href: string | null;
  liveUrl?: string | null;
  language: string | null;
  private: boolean;
  fork?: boolean;
};

export const projects: Project[] = [
  {
    id: "gym-demo",
    name: "gym-demo",
    description: "Demo website for local gyms",
    href: "https://github.com/RahilAjam/gym-demo",
    liveUrl: "https://gym-demo-seven-omega.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "clinic-demo",
    name: "clinic-demo",
    description: "Demo website for small clinics",
    href: "https://github.com/RahilAjam/clinic-demo",
    liveUrl: "https://clinic-demo-lac.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "training-demo",
    name: "training-demo",
    description: "Demo website for small training / education institutions",
    href: "https://github.com/RahilAjam/training-demo",
    liveUrl: null,
    language: "CSS",
    private: false,
  },
  {
    id: "p2p",
    name: "P2P",
    description: "For deploying the webapplication",
    href: "https://github.com/RahilAjam/P2P",
    liveUrl: "https://p2-p-lilac.vercel.app",
    language: null,
    private: false,
    fork: true,
  },
  {
    id: "student-management-system",
    name: "Student-Management-System",
    description: null,
    href: "https://github.com/RahilAjam/Student-Management-System",
    liveUrl: null,
    language: "C",
    private: false,
  },
  {
    id: "moonledger-app",
    name: "moonledger-app",
    description:
      "Moonledger is a private, mobile-friendly expense tracker for recording UPI, cash, and card spending, setting monthly budgets, and reviewing spending reports.",
    href: "https://github.com/RahilAjam/moonledger-app",
    liveUrl: "https://moonledger-2b6fb.web.app/",
    language: "JavaScript",
    private: false,
  },
  {
    id: "image-upscaler-model-1",
    name: "Image-Upscaler-Model-1",
    description:
      "A Flask web app that uses OpenCV and FSRCNN to upscale images 2x.",
    href: "https://github.com/RahilAjam/Image-Upscaler-Model-1",
    liveUrl: null,
    language: "HTML",
    private: false,
  },
  {
    id: "dsa-assignment-1",
    name: "DSA_Assignment_1",
    description: "Data Structures and Applications - Assignment 1 (2026-27)",
    href: "https://github.com/RahilAjam/DSA_Assignment_1",
    liveUrl: null,
    language: "C",
    private: false,
  },
  {
    id: "lunar-legacy",
    name: "lunar-legacy",
    description: null,
    href: "https://github.com/RahilAjam/lunar-legacy",
    liveUrl: null,
    language: "TypeScript",
    private: false,
  },
  {
    id: "private-01",
    name: "Private repository 01",
    description: "Private repository — details are not public.",
    href: null,
    liveUrl: null,
    language: null,
    private: true,
  },
  {
    id: "private-02",
    name: "Private repository 02",
    description: "Private repository — details are not public.",
    href: null,
    liveUrl: null,
    language: null,
    private: true,
  },
];

export const publicProjects = projects.filter((project) => !project.private);
export const privateProjects = projects.filter((project) => project.private);
