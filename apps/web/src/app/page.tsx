import { Suspense } from 'react';
import { ApiStatus, StatusLine } from './api-status';

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">Diskrate</h1>
      <p className="text-xl font-medium text-foreground/80">
        Rate what you hear. Dig what you don&apos;t.
      </p>
      <p className="max-w-md text-foreground/60">
        Journal d&apos;écoute, critiques et découverte musicale, sur toutes tes
        plateformes de streaming.
      </p>
      <p className="text-sm uppercase tracking-widest text-foreground/40">
        En construction
      </p>
      <Suspense
        fallback={
          <StatusLine color="bg-foreground/30" label="Vérification de l'API…" />
        }
      >
        <ApiStatus />
      </Suspense>
    </main>
  );
}
