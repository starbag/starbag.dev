import NavigationLink from "../sections/NavigationLink";
import ThemeToggle from "./ThemeToggle";

type NavigationProps = {
  class?: string;
};

export default function Navigation(props: NavigationProps) {
  return (
    <nav
      class={`sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/90 px-6 py-4 shadow-sm backdrop-blur-md ${props.class ?? ""}`}
    >
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
        <a
          href="/"
          class="gradient-text text-xl font-bold"
        >
          starbag.dev
        </a>

        <div class="flex flex-wrap items-center gap-5">
          <NavigationLink navigationName="Home" />
          <NavigationLink navigationName="Projects" />
          <NavigationLink navigationName="Tech Stack" />
          <NavigationLink navigationName="About Me" />
          <NavigationLink navigationName="Contact" />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
