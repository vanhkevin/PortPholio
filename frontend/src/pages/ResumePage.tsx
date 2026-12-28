import { Download } from 'lucide-react'

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

const experience = [
  {
    role: 'Full Stack Product Engineer',
    company: 'NullifyMatter',
    period: '2024 – Present',
    location: 'Singapore / Remote',
    bullets: [
      'Build full-stack products for NullifyMatter and its clients, from database design to UI',
      'Built and shipped nullifymatter.com.sg, gatewayoftalent.com and client.gatewayofasia.com to production',
      'Designed Postgres schemas and row level security policies for client data across many companies',
      'Built Supabase Edge Functions for PDF documents, email notifications, payments and scheduled jobs',
      'Ship fast with Lovable and Claude Code, using AI agents in my daily development work',
    ],
  },
]

const projects = [
  {
    name: 'nullifymatter.com.sg',
    stack: 'React · TypeScript · Supabase · Tailwind CSS · Lovable',
    link: 'nullifymatter.com.sg',
    bullets: [
      'Company website and client platform for NullifyMatter, a Singapore-based tech company',
      'Full-stack architecture with Supabase Auth, PostgreSQL and Row Level Security',
      'Responsive, SEO-optimized, production-deployed and live',
    ],
  },
  {
    name: 'gatewayoftalent.com',
    stack: 'React · TypeScript · Supabase · Tailwind CSS · Lovable',
    link: 'gatewayoftalent.com',
    bullets: [
      'Platform for a Singapore HR firm: work pass applications, CV submissions and recruitment',
      'Payroll module with payslips, CPF GIRO emails and employee invitations',
      'Online payments with Airwallex and an admin portal for the HR team',
    ],
  },
  {
    name: 'client.gatewayofasia.com',
    stack: 'React · TypeScript · Supabase · Tailwind CSS · Lovable',
    link: 'client.gatewayofasia.com',
    bullets: [
      'Operations platform and client portal for a corporate services firm in Singapore and Malaysia',
      'Tasks, CRM, invoices, resolutions, tax letters, KYC uploads and automated compliance reminders',
      'Client portal with OTP sign-in, 2FA and row level security so each client sees only its own company',
    ],
  },
  {
    name: 'Personal projects and self-study',
    stack: 'React · TypeScript · Tailwind CSS · Framer Motion · Docker',
    link: '2023 – 2024',
    bullets: [
      'Built SPAs with React + TypeScript, integrated Tailwind CSS and Framer Motion for polished UIs',
      'Studied React ecosystem in depth: React Query, Zustand, React Router, Zod schema validation',
      'Practiced Docker, CI/CD with GitHub Actions, deployed to Vercel and Railway',
    ],
  },
]

const skills = [
  { label: 'Frontend', items: 'React, TypeScript, TanStack, Next.js, Tailwind CSS, Framer Motion' },
  { label: 'Backend', items: 'Supabase Edge Functions (Deno), Node.js, Hono, REST API, Zod, Drizzle ORM' },
  { label: 'Database', items: 'PostgreSQL, Supabase, Row Level Security (RLS), Redis' },
  { label: 'AI', items: 'Claude API, Claude Code, AI agents' },
  { label: 'Tools', items: 'Lovable, Cloudflare Workers, Vercel, GitHub Actions, Docker, Vite' },
]

export default function ResumePage() {
  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          @page { margin: 1cm 1.4cm; size: A4; }
          /* One A4 page: tighter spacing, no paper frame. */
          .resume-sheet {
            width: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important;
            box-shadow: none !important; font-size: 12px !important; line-height: 1.35 !important;
          }
          .resume-sheet header { margin-bottom: 10px !important; }
          .resume-sheet hr { margin-bottom: 10px !important; }
          .resume-sheet section { margin-bottom: 10px !important; }
          .resume-sheet h2 { margin-bottom: 6px !important; break-after: avoid; }
          .resume-sheet li { margin-bottom: 0 !important; }
          .resume-sheet img { width: 64px !important; height: 64px !important; }
          .resume-contact { row-gap: 2px !important; margin-top: 8px !important; }
          .resume-stack { margin: 0 0 2px !important; }
          .resume-entry { margin-bottom: 7px !important; break-inside: avoid; }
          .resume-sheet td { padding-bottom: 2px !important; }
        }
        @media screen {
          body { background: #f0f0f0; }
        }
      `}</style>

      {/* Floating actions */}
      <div className="no-print fixed bottom-8 right-8 z-50 flex gap-3">
        <a
          href="/"
          className="flex items-center gap-2 rounded-xl border border-black/20 bg-white px-4 py-2.5 text-sm font-medium text-black shadow-lg hover:bg-gray-50 transition-colors"
        >
          ← Back
        </a>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-black/80 transition-colors"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </button>
      </div>

      {/* A4 Resume */}
      <div
        className="resume-sheet mx-auto my-8 bg-white shadow-xl"
        style={{
          width: 'min(794px, 100vw)',
          minHeight: '1123px',
          padding: 'clamp(28px, 4vw, 52px) clamp(20px, 5vw, 56px)',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#111',
          fontSize: '13px',
          lineHeight: '1.55',
          boxSizing: 'border-box',
        }}
      >
        {/* ── Header ── */}
        <header style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <img
              src="/avatar/Face.jpg"
              alt="Hoang Cao Viet Anh"
              width={88}
              height={88}
              style={{
                width: '88px',
                height: '88px',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: '45% 40%',
                flexShrink: 0,
                border: '1px solid #e5e5e5',
              }}
            />
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.5px', margin: 0, lineHeight: 1.1 }}>
                Hoang Cao Viet Anh
              </h1>
              <p style={{ margin: '4px 0 10px', fontSize: '14px', color: '#555', fontWeight: 500 }}>
                Full Stack Product Engineer
              </p>
            </div>
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: '#f0fdf4', border: '1px solid #bbf7d0',
              borderRadius: '999px', padding: '4px 12px',
              fontSize: '12px', fontWeight: 600, color: '#16a34a',
            }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              Available for hire
            </div>
          </div>

          <div className="resume-contact" style={{ display: 'flex', columnGap: '14px', rowGap: '6px', marginTop: '14px', flexWrap: 'wrap', fontSize: '12.5px', color: '#444' }}>
            <span>📍 Ha Noi City, Vietnam</span>
            <a href="mailto:vanhleg2301@gmail.com" style={{ color: '#111', textDecoration: 'none' }}>
              vanhleg2301@gmail.com
            </a>
            <a href="https://nullifymatter.com.sg" style={{ color: '#111', textDecoration: 'none' }}>
              nullifymatter.com.sg
            </a>
            <a href="https://gatewayoftalent.com" style={{ color: '#111', textDecoration: 'none' }}>
              gatewayoftalent.com
            </a>
            <a href="https://client.gatewayofasia.com" style={{ color: '#111', textDecoration: 'none' }}>
              client.gatewayofasia.com
            </a>
            <a href="https://github.com/vanhkevin" style={{ color: '#111', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <GithubIcon className="h-3.5 w-3.5" /> github.com/vanhkevin
            </a>
            <a href="https://www.linkedin.com/in/viet-anh-09848441b/" style={{ color: '#111', textDecoration: 'none' }}>
              linkedin.com/in/viet-anh-09848441b
            </a>
          </div>
        </header>

        <hr style={{ border: 'none', borderTop: '1.5px solid #111', margin: '0 0 20px' }} />

        {/* ── Summary ── */}
        <Section title="Summary">
          <p style={{ color: '#333', margin: 0 }}>
            Full stack product engineer building RegTech and corporate services products with React,
            TypeScript and Supabase at NullifyMatter, a Singapore-based tech company:{' '}
            <strong>client.gatewayofasia.com</strong> (corporate secretarial and tax portal),{' '}
            <strong>gatewayoftalent.com</strong> (work pass and payroll with CPF) and{' '}
            <strong>nullifymatter.com.sg</strong>. I own the full product lifecycle: architecture, database
            design and security, backend functions, UI and deployment. I work with AI tools every day and I
            am studying algorithms, system design and security for the next step.
          </p>
        </Section>

        {/* ── Experience ── */}
        <Section title="Experience">
          {experience.map((exp) => (
            <div key={exp.role} className="resume-entry" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ fontWeight: 700, fontSize: '13.5px' }}>{exp.role}</span>
                <span style={{ color: '#666', fontSize: '12px' }}>{exp.period}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: '#444', fontWeight: 500 }}>{exp.company}</span>
                <span style={{ color: '#888', fontSize: '12px' }}>{exp.location}</span>
              </div>
              <ul className="list-disc" style={{ margin: 0, paddingLeft: '16px' }}>
                {exp.bullets.map((b, i) => (
                  <li key={i} style={{ color: '#333', marginBottom: '3px' }}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        {/* ── Projects ── */}
        <Section title="Projects">
          {projects.map((p) => (
            <div key={p.name} className="resume-entry" style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ fontWeight: 700, fontSize: '13.5px' }}>{p.name}</span>
                <span style={{ color: '#666', fontSize: '11.5px' }}>{p.link}</span>
              </div>
              <p className="resume-stack" style={{ color: '#555', fontStyle: 'italic', margin: '2px 0 6px', fontSize: '12px' }}>{p.stack}</p>
              <ul className="list-disc" style={{ margin: 0, paddingLeft: '16px' }}>
                {p.bullets.map((b, i) => (
                  <li key={i} style={{ color: '#333', marginBottom: '3px' }}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        {/* ── Education ── */}
        <Section title="Education">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px' }}>
            <div>
              <span style={{ fontWeight: 700, fontSize: '13.5px' }}>Bachelor of Software Engineering</span>
              <span style={{ color: '#444', fontWeight: 500, marginLeft: '10px' }}>FPT University</span>
            </div>
            <span style={{ color: '#666', fontSize: '12px' }}>2020 – 2024</span>
          </div>
          <p style={{ color: '#555', margin: '4px 0 0', fontSize: '12.5px' }}>
            Relevant coursework: Web Programming, Database Systems, Computer Networks, Operating Systems
          </p>
        </Section>

        {/* ── Skills ── */}
        <Section title="Technical Skills">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {skills.map((s) => (
                <tr key={s.label}>
                  <td style={{ fontWeight: 600, paddingRight: '16px', paddingBottom: '5px', whiteSpace: 'nowrap', verticalAlign: 'top', width: '90px', color: '#111' }}>
                    {s.label}
                  </td>
                  <td style={{ color: '#333', paddingBottom: '5px' }}>{s.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      </div>

      <div className="no-print h-16" />
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '22px' }}>
      <h2 style={{
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        color: '#111',
        margin: '0 0 10px',
        paddingBottom: '4px',
        borderBottom: '1px solid #ddd',
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}
