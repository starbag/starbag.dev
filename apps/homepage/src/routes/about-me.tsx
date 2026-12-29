import { Title, Meta } from '@solidjs/meta';
import AboutMeSection from '../components/sections/AboutMeSection';

export default function AboutMe() {
  return (
    <main class="mx-auto">
      <Title>About Me | starbag.dev</Title>
      <Meta
        name="description"
        content="Learn more about starbaag, a developer interested in software engineering, web development and game development."
      />

      <AboutMeSection />
    </main>
  );
}
