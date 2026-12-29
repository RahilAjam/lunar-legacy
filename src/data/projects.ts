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

const privateRepositoryCount = 5;

export const publicProjects: Project[] = [
  {
    id: "moonledger-app",
    name: "moonledger-app",
    description: "A mobile expense tracker for UPI, cash, and card spending, with monthly budgets and reports.",
    href: "https://github.com/RahilAjam/moonledger-app",
    liveUrl: "https://moonledger-2b6fb.web.app/",
    language: "JavaScript",
    private: false,
  },
  {
    id: "copperhead-road-hair-preview",
    name: "copperhead-road-hair-preview",
    description: "A salon website concept for Copperhead Road Hair in Rolleston.",
    href: "https://github.com/RahilAjam/copperhead-road-hair-preview",
    liveUrl: "https://copperhead-road-hair-preview.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "clinic-demo",
    name: "clinic-demo",
    description: "A website demo for small clinics.",
    href: "https://github.com/RahilAjam/clinic-demo",
    liveUrl: "https://clinic-demo-lac.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "vogue-smiles-melbourne-demo",
    name: "Vogue-Smiles-Melbourne-Demo",
    description: "A website concept for a cosmetic dentistry practice in Melbourne.",
    href: "https://github.com/RahilAjam/Vogue-Smiles-Melbourne-Demo",
    liveUrl: "https://vogue-smiles-melbourne-demo.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "gym-demo",
    name: "gym-demo",
    description: "A website demo for local gyms.",
    href: "https://github.com/RahilAjam/gym-demo",
    liveUrl: "https://gym-demo-seven-omega.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "image-upscaler-model-1",
    name: "Image-Upscaler-Model-1",
    description: "A Flask app that uses OpenCV and FSRCNN to upscale images by 2×.",
    href: "https://github.com/RahilAjam/Image-Upscaler-Model-1",
    liveUrl: null,
    language: "HTML",
    private: false,
  },
  {
    id: "new-gen-medical-demo",
    name: "new-gen-medical-demo",
    description: "A diagnostic centre website demo for New Gen Medical Service.",
    href: "https://github.com/RahilAjam/new-gen-medical-demo",
    liveUrl: "https://new-gen-medical-demo.vercel.app",
    language: "JavaScript",
    private: false,
  },
  {
    id: "training-demo",
    name: "training-demo",
    description: "A website demo for small training and education institutions.",
    href: "https://github.com/RahilAjam/training-demo",
    liveUrl: null,
    language: "CSS",
    private: false,
  },
  {
    id: "lunar-legacy",
    name: "lunar-legacy",
    description: "My portfolio for software projects, demos, and experiments.",
    href: "https://github.com/RahilAjam/lunar-legacy",
    liveUrl: "https://lunar-legacy.vercel.app",
    language: "TypeScript",
    private: false,
  },
  {
    id: "p2p",
    name: "P2P",
    description: "A fork used to deploy the P2P web app.",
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
    id: "dsa-assignment-1",
    name: "DSA_Assignment_1",
    description: "Data Structures and Applications, assignment 1.",
    href: "https://github.com/RahilAjam/DSA_Assignment_1",
    liveUrl: null,
    language: "C",
    private: false,
  },
  {
    id: "dsa-assignment-2",
    name: "DSA_Assignment_2",
    description: "Data Structures and Applications, assignment 2.",
    href: "https://github.com/RahilAjam/DSA_Assignment_2",
    liveUrl: null,
    language: "C",
    private: false,
  },
  {
    id: "dsa-assignment-3",
    name: "DSA_Assignment_3",
    description: "Data Structures and Applications, assignment 3.",
    href: "https://github.com/RahilAjam/DSA_Assignment_3",
    liveUrl: null,
    language: "C",
    private: false,
  },
  {
    id: "ia1",
    name: "IA1",
    description: "A practice repository.",
    href: "https://github.com/RahilAjam/IA1",
    liveUrl: null,
    language: null,
    private: false,
  },
  {
    id: "collage-demo-repo",
    name: "Collage-Demo-Repo",
    description: "A demo repository for testing.",
    href: "https://github.com/RahilAjam/Collage-Demo-Repo",
    liveUrl: null,
    language: null,
    private: false,
  },
];

export const privateProjects: Project[] = Array.from(
  { length: privateRepositoryCount },
  (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: `private-${number}`,
      name: `Private repository ${number}`,
      description: null,
      href: null,
      language: null,
      private: true,
    };
  },
);

export const projects = [...publicProjects, ...privateProjects];
