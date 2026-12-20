import type { ProjectStatus } from "@/lib/project-types";

const statusStyles: Record<ProjectStatus, string> = {
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Pilot:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Private:
    "border-gray-500/30 bg-gray-500/10 text-gray-600 dark:text-gray-300",
  "In development":
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

type ProjectStatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

export default function ProjectStatusBadge({
  status,
  className = "",
}: ProjectStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${statusStyles[status]} ${className}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
