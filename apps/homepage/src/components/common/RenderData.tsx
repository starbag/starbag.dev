import { For, Show } from "solid-js";
import type { JSX } from "solid-js";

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
};

function formatLabel(label: string) {
  return label
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase());
}

export default function RenderData(props: RenderDataProps): JSX.Element {
  const data = () => props.data;

  const isObject = () =>
    typeof data() === "object" &&
    data() !== null &&
    !Array.isArray(data());

  const isContactCard = () =>
    isObject() &&
    "title" in data()! &&
    "value" in data();

  return (
    <Show when={data() !== null && data() !== undefined}>
    {typeof data() === "string" || typeof data() === "number" ? (
      <div class="space-y-1">
        <Show
          when={
            props.label &&
            !["title", "description"].includes(props.label.toLowerCase())
          }
        >
          <p class="text-sm font-semibold text-slate-500">
            {formatLabel(props.label!)}
          </p>
        </Show>

        <p class="leading-relaxed text-slate-600">
          {String(data())}
        </p>
      </div>
      ) : Array.isArray(data()) ? (
        <div class="grid gap-4 sm:grid-cols-2">
          <For each={data() as DataValue[]}>
            {(item) => (
              <div class="rounded-xl border border-slate-200 p-4">
                <RenderData data={item} />
              </div>
            )}
          </For>
        </div>
      ) : isContactCard() ? (
        <div class="rounded-xl border border-slate-200 p-5">
          <h3 class="mb-2 font-semibold text-slate-900">
            {String(data()!.title)}
          </h3>

          <Show
            when={typeof data()!.href === "string"}
            fallback={
              <p class="text-slate-600">
                {String(data()!.value)}
              </p>
            }
          >
            <a
              href={String(data()!.href)}
              target={String(data()!.href).startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              class="text-sky-600 hover:underline"
            >
              {String(data()!.value)}
            </a>
          </Show>
        </div>
      ) : isObject() ? (
        <div class="space-y-4">
          <Show
            when={
              props.label &&
              !["title", "description"].includes(props.label.toLowerCase())
            }
          >
            <p class="text-sm font-semibold text-slate-500">
              {formatLabel(props.label!)}
            </p>
          </Show>

          <For each={Object.entries(data() as Record<string, DataValue>)}>
            {([key, value]) => (
              <RenderData data={value} label={key} />
            )}
          </For>          
        </div>
      ) : null}
    </Show>
  );
}
