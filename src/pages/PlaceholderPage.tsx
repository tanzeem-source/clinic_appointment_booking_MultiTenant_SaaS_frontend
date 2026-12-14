import { Card, Badge } from "@/components/ui";

/** Stand-in for screens that are built on a later day, so navigation works from day one. */
export function PlaceholderPage({
  title,
  day,
  description,
}: {
  title: string;
  day: number;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl">
      <Card className="space-y-3">
        <Badge tone="brand">Planned for day {day}</Badge>
        <h1 className="text-2xl sm:text-3xl">{title}</h1>
        {description && <p className="text-muted">{description}</p>}
      </Card>
    </div>
  );
}
