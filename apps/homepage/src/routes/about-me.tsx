import { Title, Meta } from "@solidjs/meta";
import AboutMeSection from "../components/sections/AboutMeSection";

export default function AboutMe() {
  return (
    <main class="mx-auto max-w-5xl px-6 py-16">
      <Title>About Me | starbag.dev</Title>

      <Meta
        name="description"
        content="Learn more about starbag, a developer interested in software engineering, web development and game development."
      />

      <AboutMeSection />
    </main>
  );
}
