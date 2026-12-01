import { connection } from 'next/server';
import { fetchApiHealth } from '@/lib/api';

/** Development indicator: shows whether the API and its database respond. */
export async function ApiStatus() {
  await connection();
  const health = await fetchApiHealth();

  const label = !health
    ? 'API injoignable'
    : health.database === 'up'
      ? 'API et base de données opérationnelles'
      : 'API joignable, base de données indisponible';

  const color = !health
    ? 'bg-red-500'
    : health.database === 'up'
      ? 'bg-emerald-500'
      : 'bg-amber-500';

  return <StatusLine color={color} label={label} />;
}

export function StatusLine({ color, label }: { color: string; label: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-foreground/60">
      <span className={`size-2 rounded-full ${color}`} aria-hidden />
      {label}
    </p>
  );
}
