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
        class="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-sky-500"
      />

      <div class="mt-4 max-h-[450px] overflow-y-auto space-y-3 pr-2">
        <Show when={search().trim().length > 0}>
          <Show
            when={filteredSocials().length > 0}
            fallback={
              <p class="text-sm text-slate-500">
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
                  class="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-sky-500 hover:bg-slate-50"
                >
                  <div>
                    <h3 class="font-semibold text-slate-900">
                      {social.title}
                    </h3>

                    <p class="text-sm text-slate-500">
                      {social.value}
                    </p>
                  </div>

                  <span class="text-sky-600">↗</span>
                </a>
              )}
            </For>
          </Show>
        </Show>
      </div>
    </div>
  );
}
