
import { createSignal, createMemo, For, Show } from "solid-js";
import { socialsData } from "../../data/socialsData";

export default function SocialSearch() {
  const [search, setSearch] = createSignal("");

  const filteredSocials = createMemo(() => {
    const query = search().trim().toLowerCase();

    if (!query) return [];

    return socialsData.filter((social) => {
      return (
        social.title.toLowerCase().includes(query) ||
        social.value.toLowerCase().includes(query) ||
        social.aliases.some((alias) =>
          alias.toLowerCase().includes(query)
        )
      );
    });
  });

  return (
    <div class="w-full max-w-md">
      <input
        type="text"
        value={search()}
        onInput={(event) => setSearch(event.currentTarget.value)}
        placeholder="Search social media..."
        aria-label="Search social media"
        class="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] p-3 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent)]"
      />

      <div class="mt-4 max-h-[450px] space-y-3 overflow-y-auto pr-2">
        <Show when={search().trim().length > 0}>
          <Show
            when={filteredSocials().length > 0}
            fallback={
              <p class="text-sm text-[var(--text-muted)]">
                No social media found.
              </p>
            }
          >
            <For each={filteredSocials()}>
              {(social) => (
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
                >
                  <div>
                    <h3 class="font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {social.title}
                    </h3>

                    <p class="text-sm text-[var(--text-secondary)]">
                      {social.value}
                    </p>
                  </div>

                  <span class="text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              )}
            </For>
          </Show>
        </Show>
      </div>
    </div>
  );
}
