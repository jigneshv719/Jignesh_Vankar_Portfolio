import { Calendar, MapPin, Code, Server, Database, PenTool } from 'lucide-react';

const experiences = [
  {
    period: '2026 – Present',
    title: 'PHP and WordPress Developer',
    company: 'RMV India Pvt. Ltd.',
    description: 'Working on PHP and WordPress development for client and company projects. Applying WordPress theme and plugin customization in a production environment.',
    icon: Code,
  },
  {
    period: '2025 (2 months)',
    title: 'WordPress Developer',
    company: 'Vervex Media LLP',
    description: 'Worked on WordPress website development and customization.',
    icon: Server,
  },
  {
    period: '2022 – 2025 (3 years)',
    title: 'Front-End & Back-End Developer',
    company: 'CoreMentors Pvt. Ltd.',
    description: 'Worked across front-end and back-end tasks for client web projects. Resolved technical issues across the stack and managed multiple concurrent project tasks.',
    icon: Database,
  },
  {
    period: '2022 (3 months)',
    title: 'Front-End Development Intern',
    company: 'Odmantis Pvt. Ltd.',
    description: 'Contributed to front-end development tasks and built website interfaces with HTML, CSS, and JavaScript.',
    icon: Code,
  },
  {
    period: '2022 (4 months)',
    title: 'Web Development Intern (Node.js & React)',
    company: 'Balkrushna Technologies Pvt. Ltd.',
    description: 'Built web application features with Node.js and React, and worked with MongoDB for application data handling.',
    icon: Server,
  },
  {
    period: '2020 – 2021 (3 months)',
    title: 'UI/UX Design Intern',
    company: 'Clever Minds TechSol LLP',
    description: 'Designed website mockups and layouts using Figma.',
    icon: PenTool,
  },
  {
    period: '2020 – 2021 (1 year)',
    title: 'Freelance Web & WordPress Developer',
    company: 'Self-employed',
    description: 'Delivered web and WordPress projects for clients, customized themes and plugins, and built sites with HTML, CSS, JavaScript, and PHP.',
    icon: Database,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">My Experience</h2>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
            Hands-on experience in WordPress theme and plugin customization and full-stack development with Node.js, React, and MongoDB, across freelance, internship, and full-time roles.
          </p>
        </div>

        <div className="relative pb-8">
          {experiences.map((exp, index) => (
            <article
              key={exp.title}
              className="sticky mb-6 rounded-3xl border border-border/70 bg-white p-5 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.45)] last:mb-0 dark:border-white/10 dark:bg-[hsl(222,47%,8%)] sm:p-7"
              style={{ top: `${84 + index * 18}px`, zIndex: index + 1 }}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:text-sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  {exp.period}
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                  <exp.icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-bold leading-snug text-foreground sm:text-2xl">{exp.title}</h3>
              <div className="mb-3 flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span className="text-sm font-medium sm:text-base">{exp.company}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{exp.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
