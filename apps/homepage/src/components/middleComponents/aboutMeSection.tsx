import { aboutMeData } from "../../data/about-me-data";
import RoundedTile from "../smallComponents/RoundedTile";
import DefaultSection from "../smallComponents/DefaultSection";

export default function AboutMeSection() {
    return (
        <main class="mx-auto max-w-4xl px-4 py-12">
            {Object.values(aboutMeData).map((section) => (
                <DefaultSection
                    heading={section.heading}
                    title={section.title}
                    description={section.description}
                >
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
                </DefaultSection>
            ))}
        </main>
    );
}
