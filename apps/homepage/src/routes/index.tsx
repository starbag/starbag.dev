import { For } from "solid-js";

import DefaultSection from "../components/common/DefaultSection";
import ToggleSection from "../components/common/ToggleSection";
import { technologiesData } from "../data/technologiesData";


export default function Home() {
  return (
    <main class="mx-auto max-w-5xl px-6 py-16">
      {/* Hero */}
      <section class="flex min-h-[30vh] flex-col justify-center">
        <p class="mb-6 text-sm font-semibold uppercase tracking-widest text-sky-600">
          Developer Portfolio
        </p>

        <h1 class="text-5xl font-bold tracking-tight sm:text-7xl">
          Hey, I'm <span class="text-sky-600">starbag.</span>
        </h1>

        <h2 class="mt-5 text-2xl font-medium text-slate-500">
          Developer, problem solver and technology enthusiast.
        </h2>

        <p class="mt-6 max-w-xl leading-7 text-slate-600">
          I build software, experiment with technologies and turn ideas into
          functional applications.
        </p>

        <div class="mt-8 flex gap-4">
          <a href="/projects" class="rounded-xl bg-sky-600 px-6 py-3 text-white">
            View Projects
          </a>
          <a href="/contact" class="rounded-xl border px-6 py-3">
            Get in Touch
          </a>
        </div>
      </section>

      {/* Projects */}
      <DefaultSection
        heading="My work"
        title="Featured Projects"
        description="A collection of projects I've built while learning software development."
        projects={[
          {
            title: "Personal Portfolio",
            description: "My personal website built with SolidJS and TypeScript.",
            technologies: ["SolidJS", "TypeScript", "Tailwind CSS"],
          },
          {
            title: "TicTacToe",
            description: "A Tic-Tac-Toe game featuring an AI opponent powered by Minimax.",
            technologies: ["C#", ".NET MAUI", "SQLite"],
          },
        ]}
      />

      {/* About */}
      <DefaultSection
        heading="Who I am"
        title="A little about me."
        description="I'm a programming student with a strong interest in software development and technology. I enjoy solving problems, learning how things work and building projects."
      />

      {/* Technologies */}
      <DefaultSection
        heading="My toolkit"
        title="Technologies I work with."
      >
        
    <For each={technologiesData}>
      {(category) => (
        <ToggleSection
          label={category.type}
          content={category.technologies}
        />
      )}
    </For>
        
      </DefaultSection>

      {/* Currently Exploring */}
      <DefaultSection
        heading="What's next"
        title="Currently Exploring"
        topics={[
          "Improving my TypeScript and SolidJS skills.",
          "Learning backend development with Java and Spring.",
          "Exploring software architecture and design patterns.",
        ]}
      />

      {/* Contact */}
      <DefaultSection
        heading="Get in touch"
        title="Let's build something together."
        description="I'm always interested in interesting projects, new opportunities and connecting with people who share a passion for technology."
      >
        <a
          href="/contact"
          class="inline-block rounded-xl bg-sky-600 px-6 py-3 font-medium text-white"
        >
          Contact me →
        </a>
      </DefaultSection>
    </main>
  );
}