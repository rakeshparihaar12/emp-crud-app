import { Link } from 'react-router-dom';

const display = { fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif" };
const body = { fontFamily: "'Instrument Sans', ui-sans-serif, system-ui, sans-serif" };

const roster = [
  { name: 'Priya Sharma', role: 'Product Designer', dept: 'Design', status: 'Active', tone: '#0F6B5C' },
  { name: 'Arjun Mehta', role: 'Backend Engineer', dept: 'Engineering', status: 'Active', tone: '#0F6B5C' },
  { name: 'Neha Verma', role: 'HR Manager', dept: 'People', status: 'On leave', tone: '#B7791F' },
  { name: 'Rohan Gupta', role: 'Sales Lead', dept: 'Sales', status: 'Active', tone: '#0F6B5C' },
  { name: 'Ananya Iyer', role: 'Accountant', dept: 'Finance', status: 'Probation', tone: '#4A6178' },
];

const capabilities = [
  {
    title: 'Add new hires',
    text: "Enter a new hire's details once. The record is ready as soon as you save.",
  },
  {
    title: 'See the whole team',
    text: 'The employee list shows everyone in one view, so you never dig through files to check who is on the team.',
  },
  {
    title: 'Update when things change',
    text: 'Promotions, transfers and new contact details take a minute to edit, and the list reflects them straight away.',
  },
  {
    title: 'Remove outdated records',
    text: 'When someone leaves, delete their record so the list only shows current staff.',
  },
];

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('');

export default function Home() {
  return (
    <div className="bg-[#F2F5F7] text-[#14212B]" style={body}>
      <style>{`
        @keyframes rowIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .row-in { animation: rowIn 450ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) { .row-in { animation: none; } }
      `}</style>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1
            className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            style={display}
          >
            Know who works here, and keep it current.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#43515E]">
            Add new hires, review the full team list, update details when roles change, and
            remove records when people leave. Everything lives in one place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/create"
              className="rounded-md bg-[#0F6B5C] px-6 py-3 font-semibold text-white transition hover:bg-[#0B5549] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5C]"
            >
              Add employee
            </Link>
            <Link
              to="/employees"
              className="rounded-md border border-[#14212B]/25 px-6 py-3 font-semibold transition hover:border-[#14212B] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14212B]"
            >
              View employee list
            </Link>
          </div>
        </div>

        {/* Roster preview */}
        <div
          className="overflow-hidden rounded-lg border border-[#14212B]/15 bg-white"
          aria-label="Sample of the employee list"
        >
          <div className="flex items-center justify-between border-b border-[#14212B]/10 px-5 py-3 text-sm text-[#43515E]">
            <span className="font-semibold text-[#14212B]">Employee list</span>
            <span>Sample data</span>
          </div>
          <ul>
            {roster.map((p, i) => (
              <li
                key={p.name}
                className="row-in flex items-center gap-4 border-b border-[#14212B]/10 px-5 py-3.5 last:border-b-0"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3EAEE] text-sm font-semibold text-[#14212B]"
                  aria-hidden="true"
                >
                  {initials(p.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.name}</p>
                  <p className="truncate text-sm text-[#43515E]">
                    {p.role}, {p.dept}
                  </p>
                </div>
                <span className="flex items-center gap-2 text-sm font-medium" style={{ color: p.tone }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: p.tone }} aria-hidden="true" />
                  {p.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-t border-[#14212B]/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl" style={display}>
            Everything you need to look after your team's records
          </h2>
          <dl className="mt-10 divide-y divide-[#14212B]/10 border-y border-[#14212B]/10">
            {capabilities.map((c) => (
              <div key={c.title} className="grid gap-2 py-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
                <dt className="text-xl font-semibold" style={display}>
                  {c.title}
                </dt>
                <dd className="max-w-xl leading-relaxed text-[#43515E]">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-[#0E2A26] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight" style={display}>
              Start with the people you already have.
            </h2>
            <p className="mt-2 text-[#B9CCC7]">Add your first employee in under a minute.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/create"
              className="rounded-md bg-white px-6 py-3 font-semibold text-[#0E2A26] transition hover:bg-[#E3EAEE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Add employee
            </Link>
            <Link
              to="/employees"
              className="rounded-md border border-white/40 px-6 py-3 font-semibold transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View employee list
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
