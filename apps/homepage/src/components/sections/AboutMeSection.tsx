
import { For, Show } from "solid-js";

import { aboutMeData } from "../../data/aboutMeData";
import RoundedTile from "../common/RoundedTile";
import DefaultSection from "../common/DefaultSection";

export default function AboutMeSection() {
  return (
    <main class="mx-auto max-w-5xl">
      <div class="space-y-20">
        <For each={Object.values(aboutMeData)}>
          {(section) => (
            <DefaultSection
              heading={section.heading}
              title={section.title}
              description={section.description}
            >
              {/* Skills */}
              <Show when={section.skills?.length}>
                <div class="mt-8 grid gap-5 sm:grid-cols-2">
                  <For each={section.skills}>
                    {(skill) => (
                      <RoundedTile
                        heading={skill.title}
                        class="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--shadow)]"
                      >
                        <p class="leading-relaxed text-[var(--text-secondary)]">
                          {skill.description}
                        </p>
                      </RoundedTile>
                    )}
                  </For>
                </div>
              </Show>

              {/* Focus Areas */}
              <Show when={section.focusAreas?.length}>
                <ul class="mt-8 grid gap-3 sm:grid-cols-2">
                  <For each={section.focusAreas}>
                    {(focusArea) => (
                      <li class="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]">
                        <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10">
                          <span class="size-2 rounded-full bg-[var(--accent)]" />
                        </span>

                        <span class="text-sm font-medium text-[var(--text-primary)]">
                          {focusArea}
                        </span>
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
            </DefaultSection>
          )}
        </For>
      </div>
    </main>
  );
}
