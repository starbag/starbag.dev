type ButtonProps = {
  gradient?: boolean;
  text: string;
  path: string;
};

export default function DefaultButton(props: ButtonProps) {
  return (
    <a
      href={props.path}
      class={`inline-block rounded-xl px-6 py-3 font-medium transition-all duration-200 ${
        props.gradient
          ? "button-primary"
          : "button-secondary"
      }`}
    >
      {props.text}
    </a>
  );
}
