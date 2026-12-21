import { useEffect, useMemo, useState } from "react";
import { Container } from "../homepage/shared/Container";

// Open roles, built from Keka's public jobs feed (the same one its embed widget reads) in our own
// markup, so the list uses the site's Fira Sans and no third-party script or stylesheet runs.
const KEKA_ID = "d582e4bd-ce34-47b2-a68d-685519158dd8";
const KEKA_HOME = "https://sisinty.keka.com/careers/";
const FEED = `${KEKA_HOME}api/embedjobs/default/active/${KEKA_ID}`;
const JOB_TYPES = { 1: "Part Time", 2: "Full Time" };

const locName = (l) => l.name || l.city;
const years = (e) => {
  if (!e) return "";
  const s = String(e).trim();
  return /^[0-9]+(\.[0-9]+)?\s*\+?$/.test(s) && parseFloat(s) > 0 ? `${s} ${parseFloat(s) === 1 ? "year" : "years"}` : s;
};
const ago = (d) => `${d} ${d === 1 ? "day" : "days"} ago`;

function Chevron({ open }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`flex-none transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FilterGroup({ title, options, selected, onToggle }) {
  const [open, setOpen] = useState(true);
  if (!options.length) return null;
  return (
    <div className="border-t border-black/10 pt-4">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full cursor-pointer items-center justify-between text-left text-[16px] leading-[150%] font-medium text-black">
        {title}
        <Chevron open={open} />
      </button>
      {open && (
        <ul className="mt-3 flex flex-col gap-2">
          {options.map((o) => (
            <li key={o}>
              <label className="flex cursor-pointer items-center gap-3 text-[14px] leading-[150%] text-black/70">
                <input type="checkbox" checked={selected.has(o)} onChange={() => onToggle(o)} className="size-4 flex-none cursor-pointer accent-black" />
                <span className="min-w-0 truncate">{o}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function JobCard({ job }) {
  const locs = job.jobLocations || [];
  const meta = [
    locs.length > 2 ? `${locName(locs[0])} +${locs.length - 1} locations` : locs.map(locName).join(", "),
    years(job.experience),
    JOB_TYPES[job.jobType],
  ].filter(Boolean);
  return (
    <a
      href={`${KEKA_HOME}jobdetails/${job.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col gap-2 rounded-[12px] border border-black/10 bg-white px-5 py-4 transition-[border-color,box-shadow] duration-200 hover-fine:hover:border-black/30 hover-fine:hover:shadow-[0_4px_16px_rgba(0,0,0,.06)]"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h4 className="min-w-0 flex-1 text-[18px] leading-[130%] font-medium text-black">{job.title}</h4>
        <span className="text-[12px] leading-[150%] whitespace-nowrap text-black/50">{ago(job.publishedSinceDays)}</span>
      </div>
      {meta.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-2 text-[14px] leading-[150%] text-black/60">
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="size-[3px] rounded-full bg-black/30" />}
              {m}
            </span>
          ))}
        </p>
      )}
    </a>
  );
}

export function CareersOpenRoles() {
  const [jobs, setJobs] = useState(null); // null = loading
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [depts, setDepts] = useState(new Set());
  const [places, setPlaces] = useState(new Set());
  const [types, setTypes] = useState(new Set());

  useEffect(() => {
    const ctl = new AbortController();
    fetch(FEED, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => setJobs(Array.isArray(d) ? d : []))
      .catch((e) => e.name !== "AbortError" && setFailed(true));
    return () => ctl.abort();
  }, []);

  const options = useMemo(() => {
    const uniq = (a) => [...new Set(a.filter(Boolean))].sort((x, y) => x.localeCompare(y));
    const list = jobs || [];
    return {
      depts: uniq(list.map((j) => j.departmentName)),
      places: uniq(list.flatMap((j) => (j.jobLocations || []).map(locName))),
      types: uniq(list.map((j) => JOB_TYPES[j.jobType])),
    };
  }, [jobs]);

  const toggle = (set, setSet) => (v) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v);
    else n.add(v);
    setSet(n);
  };
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (jobs || []).filter(
      (j) =>
        (!q || j.title.toLowerCase().includes(q) || (j.departmentName || "").toLowerCase().includes(q)) &&
        (!depts.size || depts.has(j.departmentName)) &&
        (!places.size || (j.jobLocations || []).some((l) => places.has(locName(l)))) &&
        (!types.size || types.has(JOB_TYPES[j.jobType])),
    );
  }, [jobs, query, depts, places, types]);
  const groups = useMemo(() => {
    const m = new Map();
    filtered.forEach((j) => m.set(j.departmentName, [...(m.get(j.departmentName) || []), j]));
    return [...m.entries()];
  }, [filtered]);
  const filtering = query || depts.size || places.size || types.size;
  const clear = () => {
    setQuery("");
    setDepts(new Set());
    setPlaces(new Set());
    setTypes(new Set());
  };

  return (
    <section id="open-roles" className="bg-white pt-20 pb-40 font-fira-sans mobile:pb-20">
      <Container>
        <h2 className="mb-10 text-3xl font-semibold text-black" style={{ fontFeatureSettings: '"ss04" 1, "dlig" 1' }}>
          Open Roles
        </h2>

        {failed && (
          <p className="text-[16px] leading-[150%] text-black/70">
            We couldn&apos;t load the roles just now.{" "}
            <a href={KEKA_HOME} target="_blank" rel="noopener noreferrer" className="font-medium text-black underline underline-offset-4">
              See all open roles
            </a>
            .
          </p>
        )}
        {!failed && jobs === null && <p className="text-[16px] leading-[150%] text-black/50">Loading roles…</p>}

        {jobs && (
          <div className="grid grid-cols-[260px_minmax(0,1fr)] items-start gap-10 mobile:grid-cols-1 mobile:gap-8">
            <aside className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="relative min-w-0 flex-1">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-black/40">
                    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search"
                    aria-label="Search roles"
                    className="h-10 w-full rounded-[8px] border border-black/15 bg-white pr-3 pl-9 text-[14px] text-black outline-none transition-colors placeholder:text-black/40 focus:border-black"
                  />
                </div>
                {filtering && (
                  <button type="button" onClick={clear} className="cursor-pointer text-[14px] leading-[150%] text-black/60 underline underline-offset-4 hover-fine:hover:text-black">
                    Clear
                  </button>
                )}
              </div>
              <FilterGroup title="Department" options={options.depts} selected={depts} onToggle={toggle(depts, setDepts)} />
              <FilterGroup title="Location" options={options.places} selected={places} onToggle={toggle(places, setPlaces)} />
              <FilterGroup title="Job Type" options={options.types} selected={types} onToggle={toggle(types, setTypes)} />
            </aside>

            <div className="flex min-w-0 flex-col gap-10">
              {groups.length === 0 && (
                <p className="text-[16px] leading-[150%] text-black/60">{jobs.length ? "No roles match your filters." : "No open roles right now."}</p>
              )}
              {groups.map(([dept, list]) => (
                <div key={dept}>
                  <h3 className="mb-4 flex flex-wrap items-center gap-3 text-[24px] leading-[130%] font-semibold text-black">
                    {dept}
                    <span className="rounded-full bg-black/[.06] px-3 py-1 text-[12px] leading-[150%] font-normal text-black/60">
                      {list.length} {list.length === 1 ? "job" : "jobs"}
                    </span>
                  </h3>
                  <div className="grid grid-cols-2 gap-4 mobile:grid-cols-1">
                    {list.map((j) => (
                      <JobCard key={j.id} job={j} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
