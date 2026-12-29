import { Title, Meta } from '@solidjs/meta';
import RoundedTile from '../components/smallComponents/RoundedTile';

export default function AboutMe() {
  return (
    <main class="mx-auto max-w-4xl px-4 py-12">
      <Title>About Me | starbag.dev</Title>
      <Meta
        name="description"
        content="Learn more about starbaag, a developer interested in software engineering, web development and game development."
      />

      <section class="mb-12">
        <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-600">
          Get to know me
        </p>

        <h1 class="mb-6 text-4xl font-bold tracking-tight">
          About Me
        </h1>

        <p class="mb-4 text-lg leading-relaxed text-slate-600">
          Hi! I'm starbag, a student and aspiring software developer
          interested in building applications, exploring new technologies
          and solving technical problems.
        </p>

        <p class="mb-4 leading-relaxed text-slate-600">
          I enjoy working on personal projects, experimenting with different
          programming languages and understanding how software works
          under the hood.
        </p>

        <p class="leading-relaxed text-slate-600">
          My interests include full-stack development, software engineering,
          game development and open-source technologies.
          I'm constantly learning, improving my skills and looking
          for new challenges.
        </p>
      </section>

      <section class="mb-12">
        <h2 class="mb-5 text-2xl font-bold">What I do</h2>
        <div class="grid gap-4 sm:grid-cols-2">

        <RoundedTile heading="Software Engineering">
            Exploring software architecture, object-oriented programming,
            algorithms and building well-structured applications.
        </RoundedTile>

        <RoundedTile heading="Full-Stack Development">
            Developing modern web applications and exploring frontend,
            backend technologies, APIs and databases.
        </RoundedTile>

        <RoundedTile heading="Game Development">
            Creating interactive experiences, experimenting with game
            mechanics, programming logic and AI algorithms.
        </RoundedTile>

        <RoundedTile heading="Linux & Open Source">
            Exploring Linux environments, open-source software,
            developer tools and sharing personal projects on GitHub.
        </RoundedTile>

          
        </div>
      </section>

      <section class="mb-12">
        <h2 class="mb-5 text-2xl font-bold">Currently learning</h2>

        <ul class="list-inside list-disc space-y-2 text-slate-600">
          <li>Modern frontend development</li>
          <li>Backend development and databases</li>
          <li>Software architecture and design patterns</li>
          <li>Algorithms and problem solving</li>
        </ul>
      </section>

      <section>
        <h2 class="mb-4 text-2xl font-bold">Beyond coding</h2>

        <p class="leading-relaxed text-slate-600">
          Outside of programming, I enjoy exploring technology,
          learning languages, gaming and discovering new ideas.
          I'm always curious about how things work and how they
          can be improved.
        </p>
      </section>
    </main>
  );
}
