
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, ArrowRight, Download, ExternalLink, MapPin } from 'lucide-react'

const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certs', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const summary =
  'Results-driven Data Engineer with 5+ years of experience building distributed data pipelines, cloud-native data lakes, and AI-integrated platforms using Python, SQL, DBT, Spark, Databricks, and AWS. Strong in data modeling, orchestration, and GenAI enablement for real-time analytics and ML workflows.'

const experiences = [
  {
    company: 'U.S. Bank',
    location: 'Irving, Texas',
    title: 'Sr Data Engineer',
    start: 'Apr 2024',
    end: 'Present',
    bullets: [
      'Built scalable data pipelines in Python, Spark, and DBT, deployed via Airflow on AWS EMR for real-time analytics and model inputs.',
      'Created AI-ready datasets with schema-aware vector indexing to support RAG and decision-making copilots.',
      'Engineered Delta Lake and Redshift models optimized for high‑volume behavioral data.',
      'Implemented TDD for DBT and PySpark modules covering validation, schema enforcement, and output checks.',
      'Supported multi‑cloud orchestration with Airflow and Terraform; partnered with ML teams to deploy feature stores.',
    ],
  },
  {
    company: 'CommonSpirit Health',
    location: 'Chicago, Illinois',
    title: 'AWS Data Engineer',
    start: 'Nov 2022',
    end: 'Mar 2024',
    bullets: [
      'Developed AWS Glue/EMR pipelines with Spark, DBT, and SQL for clinical datasets.',
      'Modeled healthcare data in Delta Lake on Databricks with partitioning and performance optimizations.',
      'Implemented RAG and vector embeddings for AI-backed search across provider and claim records.',
      'Automated deployments via GitHub Actions and Terraform with SSDLC controls.',
    ],
  },
  {
    company: 'Aditya Birla Group',
    location: 'Mumbai, India',
    title: 'Data Engineer',
    start: 'Jul 2020',
    end: 'Jul 2022',
    bullets: [
      'Orchestrated high-throughput ETL with Airflow, Spark, and DBT for retail forecasting and AI tools.',
      'Deployed Databricks Delta pipelines on GCP, integrating transactional and customer data for AI copilots.',
      'Created prompt-tuned embeddings and vector search to power personalized recommendations.',
      'Processed Kafka streams with PySpark and Delta Lake to enrich AI training sets in real time.',
    ],
  },
  {
    company: 'Cipla',
    location: 'Mumbai, India',
    title: 'Cloud Data Engineer',
    start: 'Apr 2019',
    end: 'Jun 2020',
    bullets: [
      'Built batch and streaming pipelines in Azure Databricks and Spark for FHIR, sales, and logistics data.',
      'Created semantic layers in Snowflake and Synapse to support intelligent data assistants.',
      'Integrated RAG-driven agents with curated Delta Lake datasets and implemented standardized Airflow DAGs.',
    ],
  },
]

const skillGroups = [
  { title: 'Languages', items: ['Python', 'SQL', 'Scala', 'Shell'] },
  { title: 'ETL & Orchestration', items: ['DBT', 'Airflow', 'Prefect', 'AWS Glue'] },
  { title: 'Cloud', items: ['AWS (S3, EMR, Lambda, Redshift)', 'Azure', 'GCP'] },
  { title: 'Data Processing & Storage', items: ['Spark', 'Databricks', 'Delta Lake', 'Parquet', 'Iceberg', 'Hadoop', 'Hive'] },
  { title: 'Warehousing', items: ['Redshift', 'Snowflake', 'BigQuery'] },
  { title: 'GenAI & ML', items: ['SageMaker', 'RAG', 'Prompt Engineering', 'Feature Stores', 'Vector Search'] },
  { title: 'DevOps & CI/CD', items: ['Docker', 'Terraform', 'GitHub Actions', 'Jenkins'] },
  { title: 'Analytics', items: ['Power BI', 'Looker Studio', 'Tableau'] },
]

const education = [
  { school: 'Bradley University', degree: 'Master of Science in Computer Science', dates: 'Aug 2022 – May 2024' },
]

const certs = [
  'AWS Certified Data Analytics – Specialty',
  'GCP Professional Data Engineer',
]

const socials = {
  email: 'nitheeshvarma629@gmail.com',
  phone: '+1 (469) 609-9632',
  linkedin: 'https://www.linkedin.com/in/nitheesh-varma-me/',
  github: '',
  location: 'Dallas–Fort Worth, TX',
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <div className="mt-6 sm:mt-8 text-base/7 text-muted-foreground">{children}</div>
      </div>
    </section>
  )
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs sm:text-sm">{children}</span>
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border p-5 sm:p-6 shadow-sm">{children}</div>
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-950/60 border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-medium">NV</a>
        <nav className="hidden gap-5 sm:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-sm hover:opacity-70">{n.label}</a>
          ))}
        </nav>
        <a href="#resume" className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition">
          <Download className="h-4 w-4" />
          Resume
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <div id="top" className="relative">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="py-16 sm:py-28">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge>Data Engineer</Badge>
            <div className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {socials.location}</div>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Nitheesh Varma</h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-muted-foreground">{summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
              Get in touch <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#experience" className="inline-flex items-center gap-2 rounded-full border px-4 py-2">See experience</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a href={`mailto:${socials.email}`} className="inline-flex items-center gap-2 hover:opacity-70"><Mail className="h-4 w-4" /> {socials.email}</a>
            <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> {socials.phone}</span>
            <a href={socials.linkedin} target="_blank" className="inline-flex items-center gap-2 hover:opacity-70" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            {socials.github && <a href={socials.github} target="_blank" className="inline-flex items-center gap-2 hover:opacity-70" rel="noreferrer"><Github className="h-4 w-4" /> GitHub</a>}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function ExperienceItem({ exp }: { exp: (typeof experiences)[number] }) {
  return (
    <Card>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-base font-medium sm:text-lg">{exp.title}</h3>
          <div className="text-sm text-muted-foreground">{exp.company} • {exp.location}</div>
        </div>
        <div className="text-sm text-muted-foreground whitespace-nowrap">{exp.start} – {exp.end}</div>
      </div>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
        {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </Card>
  )
}

function Skills() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skillGroups.map((g) => (
        <Card key={g.title}>
          <div className="text-sm font-medium">{g.title}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {g.items.map((s) => <Badge key={s}>{s}</Badge>)}
          </div>
        </Card>
      ))}
    </div>
  )
}

function Education() {
  return (
    <div className="grid gap-4">
      {education.map((e) => (
        <Card key={e.school}>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
            <div>
              <div className="text-base font-medium sm:text-lg">{e.school}</div>
              <div className="text-sm text-muted-foreground">{e.degree}</div>
            </div>
            <div className="text-sm text-muted-foreground whitespace-nowrap">{e.dates}</div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function Certs() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {certs.map((c) => (
        <Card key={c}>
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm">{c}</div>
            <ExternalLink className="h-4 w-4 opacity-60" />
          </div>
        </Card>
      ))}
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} Nitheesh Varma</div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#top" className="hover:opacity-70">Back to top</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-black antialiased dark:bg-neutral-950 dark:text-neutral-100">
      <Header />
      <Hero />

      <Section id="about" title="About">
        <div className="max-w-none">
          <p>
            I build production-grade data systems: streaming and batch pipelines, Delta Lake/Parquet models, and AI-ready feature stores.
            My focus is reliable delivery, test-driven development, and tight feedback loops so models and analytics can ship without drama.
          </p>
          <p className="mt-3">
            Tools I keep reaching for: Python, SQL, Spark, DBT, Databricks, AWS, Terraform, and Kafka.
            Lately I’ve been enabling RAG patterns and vector search to make AI assistants actually useful.
          </p>
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="grid gap-4">
          {experiences.map((exp) => <ExperienceItem key={`${exp.company}-${exp.start}`} exp={exp} />)}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <Skills />
      </Section>

      <Section id="education" title="Education">
        <Education />
      </Section>

      <Section id="certs" title="Certifications">
        <Certs />
      </Section>

      <Section id="contact" title="Contact">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4" />
              <a href={`mailto:${socials.email}`} className="hover:underline">{socials.email}</a>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4" />
              <span>{socials.phone}</span>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-3 text-sm">
              <Linkedin className="h-4 w-4" />
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
            </div>
          </Card>
          {socials.github && (
            <Card>
              <div className="flex items-center gap-3 text-sm">
                <Github className="h-4 w-4" />
                <a href={socials.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              </div>
            </Card>
          )}
        </div>

        <div id="resume" className="mt-8">
          <a href="/Nitheesh_Varma_Resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
            <Download className="h-4 w-4" /> Download Resume
          </a>
        </div>
      </Section>

      <Footer />
    </div>
  )
}
