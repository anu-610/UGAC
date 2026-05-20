export default function Home() {
  const curriculumItems = [
    "Semester-wise course maps by discipline",
    "Credit distribution across core, electives, labs, and projects",
    "Interactive prerequisite chains and course dependency view",
    "Elective baskets filtered by batch and category",
    "Student-written course reviews and resource recommendations",
    "Degree planner integration to track remaining credits",
    "Graduation requirements, honours, and minor pathways",
  ];

  const teamGroups = [
    "Website Team",
    "Content Heads",
    "Designer",
    "Photo & Video Team",
    "Faculty Advisor",
    "Dean of Academics (Advisory)",
    "Academic Affairs Secretary",
    "Councillors and Sub-councillors",
  ];

  const opportunityBlocks = [
    "Minor programs: disciplines, eligibility, and registration process",
    "Semester exchange: partner universities, transfers, and timelines",
    "Honours degree: requirements, course list, and degree transcript visibility",
    "DP 399P semester internships: credits, registration, and report checkpoints",
  ];

  const flowSteps = [
    "Procedure overview",
    "Eligibility and prerequisites",
    "Required forms and documents",
    "Department and faculty approvals",
    "Submission and deadline checkpoints",
    "Final outcome and follow-up actions",
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-slate-200 bg-white p-8">
        <p className="text-sm font-medium text-blue-700">Website Development Proposal</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
          UG Academic Council · IIT Mandi
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
          A student-first platform for continuity, curriculum planning, academic guidance,
          and procedural clarity. This site turns scattered information into a single, reliable
          operating layer for undergraduates.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">2.1 Legacy and History</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Preserve institutional memory through tenure-based records of Academic Affairs
            Secretaries and initiatives, so each incoming team builds on prior work.
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Planned deliverable: public timeline and profile pages for each tenure.
          </p>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">2.3 Team</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Updated every semester with role, department, year, contact, and current focus area
            to make the council more accessible and action-oriented.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {teamGroups.map((group) => (
              <span key={group} className="badge">
                {group}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-slate-900">
          2.2 B.Tech. Curriculum and Course Structures
        </h2>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700">
          This is the highest-traffic section, designed for freshers, batch advisors, and
          students planning electives. It combines curriculum structure, prereq intelligence,
          and degree planning into one workflow.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {curriculumItems.map((item) => (
            <li key={item} className="feature-row">
              <span className="feature-dot" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">2.4 Academic Opportunities</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            A single, regularly reviewed source for programs students ask about most.
          </p>
          <ul className="mt-4 space-y-2">
            {opportunityBlocks.map((item) => (
              <li key={item} className="text-sm text-slate-700">
                • {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">2.5 Procedural Flowcharts</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Interactive, stepwise flowcharts for processes like NOC, exchange, withdrawal,
            internships, and appeals. Includes a full-diagram toggle and downloadable PDF per
            process for offline reference.
          </p>
          <div className="mt-4 space-y-2">
            {flowSteps.map((step, index) => (
              <div key={step} className="flow-step">
                <span className="flow-index">{index + 1}</span>
                <span className="text-sm text-slate-700">{step}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
