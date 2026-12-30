import { createSignal, For, Show } from "solid-js";

type Content = {
    name: string;
    icon: string;
}

type ToggleSectionProps = {
  label: string;
  content: Content[];
};

export default function ToggleSection(props: ToggleSectionProps) {
  const [isOpen, setIsOpen] = createSignal(false);

  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <section class="mb-6">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen()}
        class="flex w-full items-center justify-between text-left"
      >
        <span class="font-semibold">{props.label}</span>

        <img
          src={
            isOpen()
              ? "/icons/ui/chevron-up.svg"
              : "/icons/ui/chevron-down.svg"
          }
          alt=""
          class="h-5 w-5"
        />
      </button>

        <Show when={isOpen()}>
        <div class="mt-4 flex flex-wrap gap-3">
            <For each={props.content}>
            {(item) => (
                <div class="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2">
                <img
                    src={item.icon}
                    alt=""
                    class="h-6 w-6 object-contain"
                />

                <span>{item.name}</span>
                </div>
            )}
            </For>
        </div>
        </Show>

    </section>
  );
}