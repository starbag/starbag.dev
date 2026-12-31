export type Technology = {
  name: string;
  icon: string;
};

export type TechnologyCategory = {
  type: string;
  technologies: Technology[];
};

export const technologiesData: TechnologyCategory[] = [
  {
    type: "Web Development",
    technologies: [
      {
        name: "JavaScript",
        icon: "/icons/technologies/javascript.svg",
      },
      {
        name: "TypeScript",
        icon: "/icons/technologies/typescript.svg",
      },
      {
        name: "SolidJS",
        icon: "/icons/technologies/solidjs.svg",
      },
      {
        name: "React",
        icon: "/icons/technologies/react.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "/icons/technologies/tailwindcss.svg",
      },
      {
        name: "SCSS",
        icon: "/icons/technologies/sass.svg",
      },
    ],
  },

  {
  type: "Backend Development",
  technologies: [
    {
      name: "Node.js",
      icon: "/icons/technologies/nodejs.svg",
    },
    {
      name: "Java Spring",
      icon: "/icons/technologies/spring.svg",
    },
    {
      name: "Elixir",
      icon: "/icons/technologies/elixir.svg",
    },
    {
      name: "Phoenix",
      icon: "/icons/technologies/phoenix.svg",
    },
    {
      name: "MySQL",
      icon: "/icons/technologies/mysql.svg",
    },
    {
      name: "SQLite",
      icon: "/icons/technologies/sqlite.svg",
    },
  ],
},

  {
    type: "Game Development",
    technologies: [
      {
        name: "C++",
        icon: "/icons/technologies/cpp.svg",
      },
      {
          name: "Python",
          icon: "/icons/technologies/python.svg",
      },
      {
        name: "Unity",
        icon: "/icons/technologies/unity.svg",
        },
      {
        name: "UE",
        icon: "/icons/technologies/unrealengine.svg",
        },
      {
        name: "Godot",
        icon: "/icons/technologies/godotengine.svg",
        },
    ],
  },

  {
    type: "Tools & DevOps",
    technologies: [
      {
        name: "Docker",
        icon: "/icons/technologies/docker.svg",
      },
      {
        name: "Git",
        icon: "/icons/technologies/git.svg",
      },
      {
        name: "Linux",
        icon: "/icons/technologies/linux.svg",
      },
    ],
  },
];