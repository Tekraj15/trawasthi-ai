import { useId, useState } from "react";
import { ChevronDown, ChevronUp, Code, ExternalLink } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategoryId,
} from "../constants/project";

// Highlights shown before the "+N more highlights" toggle
const VISIBLE_HIGHLIGHTS = 3;

type Filter = ProjectCategoryId | "all";

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

// Categories in display order, each with its projects; empty ones are skipped
const GROUPS = PROJECT_CATEGORIES.map((category) => ({
  ...category,
  projects: PROJECTS.filter((project) => project.category === category.id),
})).filter((group) => group.projects.length > 0);

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All Projects", count: PROJECTS.length },
  ...GROUPS.map((group) => ({
    id: group.id,
    label: group.name,
    count: group.projects.length,
  })),
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const ProjectItem = ({ project }: { project: Project }) => {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  const highlights = project.description;
  const hiddenCount = highlights.length - VISIBLE_HIGHLIGHTS;
  const visible = expanded ? highlights : highlights.slice(0, VISIBLE_HIGHLIGHTS);

  return (
    <article className="flex flex-col gap-3 py-7 first:pt-0 last:pb-0">
      <div>
        <h4 className="text-lg font-semibold leading-snug text-gray-900">
          {project.title}
        </h4>
        {project.subtitle && (
          <p className="mt-0.5 text-sm text-gray-600">{project.subtitle}</p>
        )}
      </div>

      <ul
        id={listId}
        className="ml-5 list-disc space-y-1.5 text-[15px] leading-relaxed text-gray-700"
      >
        {visible.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((open) => !open)}
          className={`-my-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 self-start rounded text-sm font-medium text-blue-600 hover:text-blue-700 ${focusRing}`}
        >
          {expanded ? (
            <>
              Show less <ChevronUp size={16} aria-hidden="true" />
            </>
          ) : (
            <>
              +{plural(hiddenCount, "more highlight")}
              <ChevronDown size={16} aria-hidden="true" />
            </>
          )}
        </button>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-1">
        <ul aria-label="Tags" className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded bg-gray-200 px-2 py-1 text-sm text-gray-800"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(project.github || project.liveUrl) && (
          <div className="flex flex-wrap gap-5 text-sm font-medium">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded text-blue-600 hover:underline ${focusRing}`}
              >
                <Code size={16} aria-hidden="true" /> Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded text-blue-600 hover:underline ${focusRing}`}
              >
                <ExternalLink size={16} aria-hidden="true" /> Live App
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const visibleGroups =
    filter === "all" ? GROUPS : GROUPS.filter((group) => group.id === filter);

  return (
    <section id="project" className="pt-10 max-w-5xl mx-auto px-6">
      <h2 className="text-3xl font-bold">Personal Projects</h2>
      <p className="mt-1 text-gray-600">
        {plural(PROJECTS.length, "project")} across{" "}
        {plural(GROUPS.length, "focus area")}
      </p>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-6 flex flex-wrap gap-2.5"
      >
        {FILTERS.map(({ id, label, count }) => {
          const active = filter === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(id)}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm font-medium transition-colors ${focusRing} ${
                active
                  ? "border-gray-700 bg-gray-700 text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {label}
              <span
                className={`inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-1.5 text-xs font-semibold ${
                  active ? "bg-white/20" : "bg-gray-100"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Keyed by filter so the fade-in replays on every switch */}
      <div
        key={filter}
        className="mt-10 flex flex-col gap-10 motion-safe:animate-fade-in-up"
      >
        {visibleGroups.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`category-${group.id}`}
            className="grid gap-6 border-t border-gray-200 pt-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-2 size-2.5 shrink-0 rounded-full ${group.dotClass}`}
                />
                <h3
                  id={`category-${group.id}`}
                  className="text-xl font-bold leading-snug text-gray-900"
                >
                  {group.name}
                </h3>
              </div>
              <p className="text-sm font-semibold text-gray-500">
                {plural(group.projects.length, "project")}
              </p>
              <p className="text-sm leading-relaxed text-gray-600">
                {group.description}
              </p>
            </div>

            <div className="flex flex-col divide-y divide-gray-100">
              {group.projects.map((project) => (
                <ProjectItem key={project.title} project={project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default Projects;
