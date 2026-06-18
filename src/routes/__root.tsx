import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

import { reportLovableError } from "../lib/lovable-error-reporting";
import { MusicToggle, SecretCan } from "../components/SiteShell";
import { AudioManagerProvider } from "../lib/audio-manager";

function NotFoundComponent() {
  return (
    <div className="sky-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-8 text-center">
        <h1 className="text-6xl">404</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          this page doesn't exist. like his feelings for you 😭
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground hover:scale-105 transition"
        >
          go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="sky-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-8 text-center">
        <h1 className="text-2xl">something broke 😭😭</h1>
        <p className="mt-2 text-sm text-muted-foreground">even the website is being dramatic.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground hover:scale-105 transition"
          >
            try again
          </button>
          <a
            href="/"
            className="rounded-full border px-4 py-2 text-sm hover:bg-white/40 transition"
          >
            go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AudioManagerProvider>
        <div className="relative min-h-screen">
          <Outlet />
          <MusicToggle />
          <SecretCan />
        </div>
      </AudioManagerProvider>
    </QueryClientProvider>
  );
}
