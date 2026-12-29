import { aboutMeData } from "../../data/about-me-data";
import RoundedTile from "../smallComponents/RoundedTile";

export default function AboutMeSection() {
    return (
        <main class="mx-auto max-w-4xl px-4 py-12">
            {Object.values(aboutMeData).map((section) => (
                <section class="mb-12">
                    <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-600">
                        {section.heading}
                    </p>

                    <h2 class="mb-4 text-3xl font-bold">
                        {section.title}
                    </h2>

                    <p class="mb-6 leading-relaxed text-slate-600">
                        {section.description}
                    </p>

                    {section.skills && (
                        <div class="grid gap-4 sm:grid-cols-2">
                            {section.skills.map((skill) => (
                                <RoundedTile heading={skill.title}>
                                    {skill.description}
                                </RoundedTile>
                            ))}
                        </div>
                    )}

                    {section.focusAreas && (
                        <ul class="list-inside list-disc space-y-2 text-slate-600">
                            {section.focusAreas.map((focusArea) => (
                                <li>{focusArea}</li>
                            ))}
                        </ul>
                    )}
                </section>
            ))}
        </main>
    );
}
