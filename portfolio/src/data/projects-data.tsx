type ProjectsData = {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    technologies?: string[];
    githubUrl?: string;
    liveDemoUrl?: string;
    status?: "completed" | "in-progress" | "planned";
    year?: number;
    featured?: boolean;
};

export const projectsData: ProjectsData[] = [
    {
        id: 1,
        title: "Portfolio Website",
        description: "A personal portfolio website to showcase my projects and skills.",
        imageUrl: "/images/portfolio.png",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        githubUrl: "https://github.com/yourusername/portfolio",
        liveDemoUrl: "https://yourusername.github.io/portfolio",
        status: "completed",
        year: 2023,
        featured: true
    },
    {
        id: 1,
        title: "Portfolio Website",
        description: "A personal portfolio website to showcase my projects and skills.",
        imageUrl: "/images/portfolio.png",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        githubUrl: "https://github.com/yourusername/portfolio",
        liveDemoUrl: "https://yourusername.github.io/portfolio",
        status: "completed",
        year: 2023,
        featured: true
    }
] 