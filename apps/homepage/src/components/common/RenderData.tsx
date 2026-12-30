
import { For, Show } from "solid-js";
import type { JSX } from "solid-js";
import RoundedTile from "./RoundedTile";

export type DataValue =
  | string
  | number
  | null
  | undefined
  | DataValue[]
  | { [key: string]: DataValue };

type RenderDataProps = {
  data: DataValue;
  label?: string;

  // Appearance
  variant?: "default" | "card" | "minimal";
  class?: string;
  showLabels?: boolean;
  columns?: 1 | 2 | 3 | 4;
};

function formatLabel(label: string) {
  return label
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase());
}

export default function RenderData(props: RenderDataProps): JSX.Element {
  const data = () => props.data;

  const variant = () => props.variant ?? "default";
  const showLabels = () => props.showLabels ?? true;
  const columns = () => props.columns ?? 2;

  const isObject = () =>
    typeof data() === "object" &&
    data() !== null &&
    !Array.isArray(data());

  const isContactCard = () =>
    isObject() &&
    "title" in data()! &&
    "value" in data()!;

  const cardClasses = () => {
    switch (variant()) {
      case "card":
        return "rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5";
      case "minimal":
        return "rounded-lg p-2";
      default:
        return "rounded-xl p-3";
    }
  };

  const gridClasses = () => {
    const classes = {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    };

    return classes[columns()];
  };

  return (
    <Show when={data() !== null && data() !== undefined}>
      {typeof data() === "string" || typeof data() === "number" ? (
        <p class={`leading-relaxed text-[var(--text-secondary)] ${props.class ?? ""}`}>
          {String(data())}
        </p>
      ) : Array.isArray(data()) ? (
        <div class={`grid gap-4 ${gridClasses()} ${props.class ?? ""}`}>
          <For each={data() as DataValue[]}>
            {(item) => (
              <RoundedTile>
                <RenderData
                  data={item}
                  variant={variant()}
                  showLabels={showLabels()}
                />
              </RoundedTile>
            )}
          </For>
        </div>
      ) : isContactCard() ? (
        <div class={`${cardClasses()} ${props.class ?? ""}`}>
          <h3 class="mb-2 font-semibold text-[var(--text-primary)]">
            {String((data() as Record<string, DataValue>).title)}
          </h3>

          <Show
            when={typeof (data() as Record<string, DataValue>).href === "string"}
            fallback={
              <p class="text-[var(--text-secondary)]">
                {String((data() as Record<string, DataValue>).value)}
              </p>
            }
          >
            <a
              href={String((data() as Record<string, DataValue>).href)}
              target={
                String((data() as Record<string, DataValue>).href).startsWith("http")
                  ? "_blank"
                  : undefined
              }
              rel="noopener noreferrer"
              class="text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] hover:underline"
            >
              {String((data() as Record<string, DataValue>).value)}
            </a>
          </Show>
        </div>
      ) : isObject() ? (
        <div class={`space-y-4 ${props.class ?? ""}`}>
          <Show when={showLabels() && props.label &&
            !["title", "description"].includes(props.label.toLowerCase())}>
            <p class="text-sm font-semibold text-[var(--accent)]">
              {formatLabel(props.label!)}
            </p>
          </Show>

          <For each={Object.entries(data() as Record<string, DataValue>)}>
            {([key, value]) => (
              <RenderData
                data={value}
                label={key}
                variant={variant()}
                showLabels={showLabels()}
                columns={columns()}
              />
            )}
          </For>
        </div>
      ) : null}
    </Show>
  );
}
