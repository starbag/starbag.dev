import { For, Show } from "solid-js";
import type { JSX } from "solid-js";
import RenderData from "./RenderData";
import type { DataValue } from "./RenderData";

type DefaultSectionProps = {
  heading?: string;
  title?: string;
  description?: string;
  additional?: string;
  additionalClassName?: string;
  additionalHref?: string;
  children?: JSX.Element;
  [key: string]: DataValue | JSX.Element;
};

export default function DefaultSection(props: DefaultSectionProps) {
  const excluded = ["heading", "title", "description", "additional", "additionalClassName", "additionalHref", "children"];

  return (
    <section class="mb-12">
      <Show when={props.heading}>
        <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-600">
          {props.heading}
        </p>
      </Show>

      <Show when={props.title}>
        <h2 class="mb-4 text-3xl font-bold">
          {props.title}
        </h2>
      </Show>

      <Show when={props.description}>
        <p class="mb-6 leading-relaxed text-slate-600">
          {props.description}
        </p>
      </Show>

    <Show when={props.additional}>
      <Show
        when={props.additionalHref}
        fallback={
          <span class={`text-sm font-semibold text-[var(--accent)] ${props.additionalClassName ?? ""}`}>
            {props.additional}
          </span>
        }
      >
        <a
          href={props.additionalHref!}
          class={`text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] ${props.additionalClassName ?? ""}`}
        >
          {props.additional}
        </a>
      </Show>
    </Show>

      <div class="space-y-6">
        <For each={Object.entries(props).filter(([key]) => !excluded.includes(key))}>
          {([key, value]) => (
            <RenderData
              label={key}
              data={value as DataValue}
            />
          )}
        </For>
      </div>

      {props.children}
    </section>
  );
}
