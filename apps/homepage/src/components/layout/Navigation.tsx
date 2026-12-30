import NavigationLink from '../sections/NavigationLink';
import ThemeToggle from './ThemeToggle';

export default function Navigation(props: {class ?: string}) {
    return (
        <nav class={`bg-slate-800 p-4 ${props.class ?? ''}`}>
            <NavigationLink navigationName="Home" />
            <NavigationLink navigationName="Projects" />
            <NavigationLink navigationName="Tech Stack" />
            <NavigationLink navigationName="About Me" />
            <NavigationLink navigationName="Contact" />
            <ThemeToggle/>
        </nav>
    )
}