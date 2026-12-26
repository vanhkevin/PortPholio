import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useHireModal } from '@/components/HireModal'
import { StackCanvas } from '@/components/portfolio/StackCanvas'
import nullifyImage from '@/assets/work/nullifymatter.webp'
import talentImage from '@/assets/work/gateway-of-talent.webp'
import asiaImage from '@/assets/work/gateway-of-asia.webp'
import roadImage from '@/assets/work/road-to-big-tech.webp'

const EMAIL = 'vanhleg2301@gmail.com'

// Bottom to top, as in the 3D stack.
const layers = [
  {
    title: 'Database',
    text: 'Every product starts as tables. I design the schema first, so payroll, invoices and compliance dates have one source of truth.',
    tech: 'PostgreSQL, Supabase, Drizzle ORM and Redis',
  },
  {
    title: 'Access rules',
    text: 'The rules live in the database. A client signs in and sees only their own company, whatever the screen asks for.',
    tech: 'Row level security, OTP and 2FA',
  },
  {
    title: 'Server functions',
    text: 'Payslips, CPF GIRO emails, Airwallex payments and tax reminders run here, close to the data and away from the browser.',
    tech: 'Supabase Edge Functions, Node.js, Hono, REST and Zod',
  },
  {
    title: 'Interface',
    text: 'The layer people touch. Fast, clear and responsive, because staff use it all day.',
    tech: 'React, TypeScript, TanStack, Next.js, Tailwind CSS and Framer Motion',
  },
]

const projects = [
  {
    title: 'NullifyMatter',
    role: 'Company website and client platform',
    summary: 'Built from database to UI with Supabase Auth, PostgreSQL and row level security. Responsive, SEO ready and live in production.',
    link: 'https://nullifymatter.com.sg',
    image: nullifyImage,
  },
  {
    title: 'Gateway of Talent',
    role: 'Work pass, recruitment and payroll platform with CPF',
    summary: 'Work pass applications, recruitment and payroll with payslips, CPF GIRO emails and Airwallex payments for a Singapore HR firm.',
    link: 'https://gatewayoftalent.com',
    image: talentImage,
  },
  {
    title: 'Gateway of Asia',
    role: 'Corporate secretarial and tax client portal',
    summary:
      'Tasks, CRM, invoices, tax letters and compliance reminders for a firm in Singapore and Malaysia. Clients sign in with OTP and 2FA and see only their own company.',
    link: 'https://client.gatewayofasia.com',
    image: asiaImage,
  },
  {
    title: 'Road to Big Tech',
    role: 'Study app with Python in the browser',
    summary: 'My study app for algorithms, system design, AI engineering and cybersecurity, with Python running in the browser.',
    link: '/roadmap',
    image: roadImage,
  },
]
const projectImages = projects.map((p) => p.image)

const stats = [
  { value: '4', label: 'Products shipped' },
  { value: '3', label: 'Live client platforms' },
  { value: '2+', label: 'Years building products' },
  { value: 'SG, MY', label: 'Markets served' },
]

const button = 'inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5'
const solid = cn(button, 'bg-foreground text-background')
const outline = cn(button, 'border-[1.5px] border-foreground/70')
const shell = 'relative z-10 mx-auto flex w-full max-w-[1400px] flex-col px-5 md:px-10'
const display = 'font-display font-extrabold tracking-tight'
const inlineLink = 'text-foreground underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground'

interface PartProps {
  scene: string
  children: React.ReactNode
}

// One step of the scroll. On a phone the text is a sheet under the 3D object, with its own background.
function Part({ scene, children }: PartProps) {
  return (
    <section data-scene={scene} data-sheet="" className={cn(shell, 'min-h-[124svh] justify-end lg:min-h-[100svh] lg:justify-center')}>
      <div data-scene-text="" className="-mx-5 bg-background px-5 pb-[7svh] pt-6 md:-mx-10 md:px-10 lg:mx-0 lg:w-[min(500px,42vw)] lg:bg-transparent lg:p-0">
        {children}
      </div>
    </section>
  )
}

export default function HomePage() {
  const { openModal } = useHireModal()

  return (
    <div className="flex flex-col">
      <StackCanvas images={projectImages} />

      <section data-scene="hero" className={cn(shell, 'min-h-[100svh] justify-between pt-24 md:pt-28 lg:cursor-grab lg:active:cursor-grabbing')}>
        <h1 data-scene-title="" className={cn(display, 'cursor-auto text-[8.7vw] uppercase leading-[0.9] lg:text-[min(8.4vw,130px,16.5svh)]')}>
          <span className="block whitespace-nowrap">Hoang Cao</span>
          <span className="block whitespace-nowrap">Viet Anh</span>
        </h1>
        <div data-scene-text="" className="-mx-5 flex flex-col items-start gap-6 bg-background px-5 pb-10 pt-5 md:-mx-10 md:px-10 lg:mx-0 lg:w-fit lg:bg-transparent lg:px-0">
          <p className="max-w-[440px] cursor-auto text-[17px] leading-relaxed md:text-[19px]">
            Full stack product engineer. I build every layer, from the Postgres schema to the screen your clients use.
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Available for hire
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> Ha Noi City, Vietnam
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={openModal} className={solid}>
              Hire me
            </button>
            <Link to="/resume" className={outline}>
              Resume
            </Link>
          </div>
        </div>
      </section>

      <div id="stack" className="-scroll-mt-[24svh] lg:scroll-mt-0">
        {layers.map((layer, i) => (
          <Part key={layer.title} scene={`layer${i}`}>
            <h2 className={cn(display, 'text-[32px] leading-[0.98] lg:text-[clamp(38px,4.2vw,62px)]')}>{layer.title}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground lg:mt-5 lg:text-lg">{layer.text}</p>
            <p className="mt-4 text-base font-medium">{layer.tech}</p>
          </Part>
        ))}
      </div>

      <div id="works" className="-scroll-mt-[24svh] lg:scroll-mt-0">
        {projects.map((project, i) => (
          <Part key={project.title} scene={`work${i}`}>
            <h2 className={cn(display, 'text-[27px] leading-[1.02] lg:text-[clamp(32px,3.2vw,48px)]')}>{project.title}</h2>
            <p className="mt-4 text-base font-medium">{project.role}</p>
            <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">{project.summary}</p>
            <a
              href={project.link}
              target={project.link.startsWith('/') ? undefined : '_blank'}
              rel={project.link.startsWith('/') ? undefined : 'noopener noreferrer'}
              className={cn(solid, 'mt-7')}
            >
              Open {project.title} <ArrowUpRight className="h-4 w-4" />
            </a>
          </Part>
        ))}
      </div>

      <section id="about" data-scene="about" className={cn(shell, 'min-h-[100svh] justify-center bg-background py-28 lg:bg-transparent')}>
        <div data-scene-text="" className="lg:w-[min(600px,48vw)]">
          <h2 className="sr-only">About me</h2>
          <p className="text-pretty text-2xl font-medium leading-snug lg:text-[clamp(24px,2.1vw,30px)]">
            I build complete products for corporate services firms in Singapore and Malaysia: corporate secretarial and tax portals, work pass and payroll
            systems with CPF and automated compliance reminders.
          </p>
          <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
            I build them at{' '}
            <a href="https://nullifymatter.com.sg" target="_blank" rel="noopener noreferrer" className={inlineLink}>
              NullifyMatter
            </a>
            , a Singapore-based tech company. Every day I work with Lovable, Claude Code, the Claude API, Cloudflare Workers, Vercel, GitHub Actions and Docker.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            I also study algorithms, system design and security in public on my{' '}
            <Link to="/roadmap" className={inlineLink}>
              Road to Big Tech
            </Link>
            . Guided by my mentor <span className="text-foreground">Dũng</span> throughout this journey.
          </p>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-base text-muted-foreground">{stat.label}</dt>
                <dd className={cn(display, 'whitespace-nowrap text-[26px] leading-tight lg:text-[clamp(30px,2.9vw,42px)]')}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" data-scene="end" className={cn(shell, 'min-h-[100svh] justify-between pb-12 pt-28 md:pt-36')}>
        <h2 data-scene-title="" className={cn(display, 'w-fit whitespace-nowrap text-[8.6vw] uppercase leading-[0.9] lg:text-[min(5.6vw,88px)]')}>
          Let's work
          <br />
          together
        </h2>
        <div data-scene-text="" className="flex w-fit flex-col items-start gap-6">
          <a href={`mailto:${EMAIL}`} className="font-display text-[clamp(19px,2.6vw,36px)] font-bold underline decoration-2 underline-offset-8">
            {EMAIL}
          </a>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/viet-anh-09848441b/" target="_blank" rel="noopener noreferrer" className={outline}>
              LinkedIn
            </a>
            <a href="https://github.com/vanhkevin" target="_blank" rel="noopener noreferrer" className={outline}>
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
