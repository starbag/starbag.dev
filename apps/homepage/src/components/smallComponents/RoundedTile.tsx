import type { JSX } from 'solid-js';

type RoundedTileProps = {
    class?: string;
    heading?: string;
    children?: JSX.Element;
};

export default function RoundedTile(props: RoundedTileProps) {
    return (
        <div class={`rounded-xl border border-slate-200 p-5 ${props.class ?? ''}`}>
            {props.heading && (
                <h3 class="mb-2 font-semibold text-slate-900">
                    {props.heading}
                </h3>
            )}

            <div class="text-sm leading-relaxed text-slate-600">
                {props.children}
            </div>
        </div>
    );
}
