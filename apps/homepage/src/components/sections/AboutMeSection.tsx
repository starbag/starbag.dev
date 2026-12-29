import { aboutMeData } from "../../data/aboutMeData";
import RoundedTile from "../common/RoundedTile";
import DefaultSection from "../common/DefaultSection";

export default function AboutMeSection() {
  return (
    <main class="mx-auto max-w-5xl px-6 py-16">
      <div class="space-y-20">
        {Object.values(aboutMeData).map((section) => (
          <DefaultSection
            heading={section.heading}
            title={section.title}
            description={section.description}
          >
            {section.skills && (
              <div class="mt-8 grid gap-5 sm:grid-cols-2">
                {section.skills.map((skill) => (
                  <RoundedTile
                    heading={skill.title}
                    class="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100/50"
                  >
                    <p class="leading-relaxed text-slate-600">
                      {skill.description}
                    </p>
                  </RoundedTile>
                ))}
              </div>
            )}

            {section.focusAreas && (
              <div class="mt-8 grid gap-3 sm:grid-cols-2">
                {section.focusAreas.map((focusArea) => (
                  <div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-200 hover:border-sky-300 hover:bg-sky-50/50">
                    <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                      <span class="size-2 rounded-full bg-sky-500" />
                    </span>

                    <span class="text-sm font-medium text-slate-700">
                      {focusArea}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </DefaultSection>
        ))}
      </div>
    </main>
  );
}
