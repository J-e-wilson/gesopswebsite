import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { Container } from './Container';

/** Base pulsing block. Static (no pulse) under prefers-reduced-motion rather than just a slower pulse. */
export function Skeleton({ className }: { className?: string }) {
  const reduced = useReducedMotionSafe();
  return <div className={`rounded-md bg-gray-100 ${reduced ? '' : 'animate-pulse'} ${className ?? ''}`} aria-hidden="true" />;
}

/** Matches PeopleGrid's shape: avatar circle + two text lines, repeated in a grid. */
export function PeopleGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <Container size="wide" className="pb-20 pt-14 lg:pb-28 lg:pt-16">
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="h-14 w-14 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2 pt-1">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-3 w-full" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

/** Matches DocumentList's shape: a hairline-divided row per document. */
export function DocumentListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <Container size="list" className="pb-20 pt-14 lg:pb-28 lg:pt-16">
      <div className="border-t-2 border-ink">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4 border-b border-gray-100 py-4">
            <div className="w-full space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-1/4" />
            </div>
            <Skeleton className="h-5 w-5 shrink-0 rounded" />
          </div>
        ))}
      </div>
    </Container>
  );
}

/** Matches PastTrustees' table shape. */
export function TableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <Container size="table" className="pb-20 pt-14 lg:pb-28 lg:pt-16">
      <div className="space-y-3 border-t-2 border-ink pt-4">
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} className="h-6 w-full" />
        ))}
      </div>
    </Container>
  );
}
