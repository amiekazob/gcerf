"use client";

import { useState } from "react";
import { currentProjects } from "@/content/projects";

const allFilterValue = "all";

// Keep the other project records in content/projects.ts for future use; only these programmes are shown for now.
const visibleProgrammes = new Set([
  "Climate Action & Resilience",
  "Water Security & Blue Ecosystems",
  "Climate & Environmental Education",
  "Renewable Energy & Green Technology",
  "Biodiversity & Ecosystem Conservation",
]);

const visibleProjects = currentProjects.filter((project) => visibleProgrammes.has(project.programme));

const programmes = Array.from(new Set(visibleProjects.map((project) => project.programme))).sort(
  (first, second) => first.localeCompare(second),
);

const statuses = Array.from(new Set(visibleProjects.map((project) => project.status))).sort(
  (first, second) => first.localeCompare(second),
);

const filterSelectClassName =
  "mt-2 h-12 w-full rounded-lg border border-[#d9e4dc] bg-white px-3 text-sm text-[#20372d] outline-none transition focus-visible:ring-2 focus-visible:ring-emerald-700";

export function CurrentProjectsExplorer() {
  const [selectedProgramme, setSelectedProgramme] = useState(allFilterValue);
  const [selectedSubProgramme, setSelectedSubProgramme] = useState(allFilterValue);
  const [selectedStatus, setSelectedStatus] = useState(allFilterValue);

  const availableProjects = visibleProjects.filter(
    (project) => selectedProgramme === allFilterValue || project.programme === selectedProgramme,
  );
  const subProgrammes = Array.from(
    new Set(availableProjects.map((project) => project.subProgramme)),
  ).sort((first, second) => first.localeCompare(second));

  const filteredProjects = availableProjects.filter(
    (project) =>
      (selectedSubProgramme === allFilterValue || project.subProgramme === selectedSubProgramme) &&
      (selectedStatus === allFilterValue || project.status === selectedStatus),
  );

  function resetFilters() {
    setSelectedProgramme(allFilterValue);
    setSelectedSubProgramme(allFilterValue);
    setSelectedStatus(allFilterValue);
  }

  return (
    <div>
      <section
        aria-label="Filter current projects"
        className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-[0_12px_35px_rgba(15,45,35,0.06)] sm:p-6"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <label className="text-sm font-semibold text-[#294638]">
            Programme
            <select
              className={filterSelectClassName}
              value={selectedProgramme}
              onChange={(event) => {
                setSelectedProgramme(event.target.value);
                setSelectedSubProgramme(allFilterValue);
              }}
            >
              <option value={allFilterValue}>All programmes</option>
              {programmes.map((programme) => (
                <option key={programme} value={programme}>
                  {programme}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-[#294638]">
            Sub-programme
            <select
              className={filterSelectClassName}
              value={selectedSubProgramme}
              onChange={(event) => setSelectedSubProgramme(event.target.value)}
            >
              <option value={allFilterValue}>All sub-programmes</option>
              {subProgrammes.map((subProgramme) => (
                <option key={subProgramme} value={subProgramme}>
                  {subProgramme}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-[#294638]">
            Project status
            <select
              className={filterSelectClassName}
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
            >
              <option value={allFilterValue}>All statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="mt-5 inline-flex min-h-10 items-center rounded-full border border-emerald-900/15 px-4 text-sm font-semibold text-emerald-900 transition-colors hover:border-emerald-800/30 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Reset filters
        </button>
      </section>

      <p aria-live="polite" className="mt-6 text-sm font-medium text-[#53645c]">
        Showing {filteredProjects.length} of {visibleProjects.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.name}
              className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_12px_35px_rgba(15,45,35,0.08)]"
            >
              <div
                className="grid aspect-[3/2] place-items-center overflow-hidden px-7 py-8 text-center"
                style={{ backgroundColor: project.tint }}
              >
                <h2
                  className="max-w-sm text-xl leading-tight font-bold tracking-[0.025em] text-white uppercase text-balance sm:text-2xl"
                  style={{ color: "#fff", fontFamily: "Arial, sans-serif", fontWeight: 700 }}
                >
                  {project.name}
                </h2>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="min-w-0 text-xs leading-5 font-bold tracking-[0.11em] text-emerald-800 uppercase">
                    {project.programme}
                  </p>
                  <span className="shrink-0 rounded-full border border-[#e4ddbd] bg-[#fbf8e9] px-3 py-1 text-xs font-semibold text-[#5b5432]">
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-base leading-7 text-[#53645c]">
                  {project.description}
                </p>

                <div className="mt-auto border-t border-emerald-900/10 pt-5">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#718178] uppercase">
                    Sub-programme
                  </p>
                  <p className="mt-1 text-sm leading-6 font-medium text-[#294638]">
                    {project.subProgramme}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-emerald-900/10 bg-white p-8 text-center text-[#53645c]">
          No projects match these filters. Try changing your selection or reset the filters.
        </div>
      )}
    </div>
  );
}
