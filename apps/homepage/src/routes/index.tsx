import { For } from "solid-js";

import DefaultSection from "../components/common/DefaultSection";
import ToggleSection from "../components/common/ToggleSection";
import { technologiesData } from "../data/technologiesData";
import DefaultButton from "../components/common/DefaultButton";

export default function Home() {
  return (
    <main class="mx-auto max-w-5xl px-6 py-16">

      {/* Hero */}
      <section class="flex min-h-[30vh] flex-col justify-center">
        <p class="mb-6 text-sm font-bold uppercase tracking-widest text-[var(--accent)]">
          Developer Portfolio
        </p>

        <h1 class="text-5xl font-bold tracking-tight text-[var(--text-primary)] sm:text-7xl">
          Hey, I'm{" "}
          <span class="gradient-text">starbag.</span>
        </h1>

        <h2 class="mt-5 text-2xl font-medium text-[var(--text-secondary)]">
          Developer, problem solver and technology enthusiast.
        </h2>

        <p class="mt-6 max-w-xl leading-7 text-[var(--text-secondary)]">
          I build software, experiment with technologies and turn ideas into
          functional applications.
        </p>

        <div class="mt-8 flex flex-wrap gap-4">
          <DefaultButton
            text="View Projects →"
            path="/projects"
            gradient={true}
          />
          <DefaultButton
            text="Get in Touch →"
            path="/contact"
            gradient={false}
          />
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
        additional="See More"
        additionalClassName="mb-6 inline-block rounded-xl bg-[var(--surface)] px-5 py-3 hover:bg-[var(--surface-hover)]"
        additionalHref="/projects"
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
        <div class="space-y-4">
          <For each={technologiesData}>
            {(category) => (
              <ToggleSection
                label={category.type}
                content={category.technologies}
              />
            )}
          </For>
        </div>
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
        additional="Contact me →"
        additionalClassName="button-primary inline-block rounded-xl px-6 py-3 font-medium"
        additionalHref="/contact"
      />

    </main>
  );
}
