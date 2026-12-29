import { Title, Meta } from '@solidjs/meta';
import AboutMeSection from '../components/middleComponents/AboutMeSection';

export default function AboutMe() {
  return (
    <main class="mx-auto max-w-4xl px-4 py-12">
      <Title>About Me | starbag.dev</Title>
      <Meta
        name="description"
        content="Learn more about starbaag, a developer interested in software engineering, web development and game development."
      />

      <AboutMeSection />
    </main>
  );
}
