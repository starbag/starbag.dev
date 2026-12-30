import { Title } from '@solidjs/meta';
import { Loading } from 'solid-js';
import { paths, Router } from './router';
import './App.css';
import "./styles/theme.scss";

import Navigation from './components/layout/Navigation';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        {(props) => (
          <>
            <Title>Solid App</Title>
            <Navigation class="mb-4" />

            <Loading fallback={<main class="px-4 py-12">Loading…</main>}>
              {props.children}
            </Loading>
          </>
        )}
      </Router>
    </ThemeProvider>
  );
}
