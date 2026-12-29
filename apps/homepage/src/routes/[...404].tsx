import { Title } from '@solidjs/meta';
import type { RouteDefinition } from '@solidjs/router';
import { httpStatus } from '@solidjs/web';

export const route = {
  preload: () => httpStatus(404),
} satisfies RouteDefinition;

export default function NotFound() {
  return (
    <main class="px-4 py-12">
      <Title>Page Not Found</Title>
      <h1 class="my-4 text-4xl font-bold">Page Not Found</h1>
    </main>
  );
}
