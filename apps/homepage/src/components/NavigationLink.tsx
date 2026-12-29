export default function NavigationLink(props: { navigationName: string }) {
    const href = props.navigationName === "Home"
        ? "/"
        : `/${props.navigationName.toLowerCase().split(" ").join("-")}`;

    return (
        <a
            class="mx-0.5 inline-block rounded-lg px-3 py-1.5 font-semibold text-sky-300 no-underline transition-colors hover:bg-white/10 hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
            href={href}
        >
            {props.navigationName}
        </a>
    );
}
