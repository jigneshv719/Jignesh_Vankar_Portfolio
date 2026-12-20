import { Button } from '@/components/ui/button';
import {
  Download,
  MessageCircle,
  Code2,
  Users,
  ArrowRight,
  Star,
  Sparkles,
  MapPin,
} from 'lucide-react';
import HeroParticles from '@/components/HeroParticles';

const stats = [
  { value: '4+', label: 'Years Exp', icon: Users },
  { value: '25+', label: 'Projects', icon: Code2 },
  { value: '100%', label: 'Satisfaction', icon: Star },
];

const skills = ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'React', 'Node.js'];

const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Jignesh_Vankar_Resume.pdf';
    link.download = 'Jignesh_Vankar_Resume.pdf';
    link.click();
  };

  const handleGetInTouch = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative flex min-h-[92svh] items-center overflow-hidden bg-transparent lg:min-h-screen">
      <HeroParticles />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:gap-14 lg:px-8 lg:py-20">
        <div className="text-center lg:text-left">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_0_4px_hsl(259_100%_65%_/_0.18)]" />
              Open to work
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              India
            </span>
          </div>

          <h1 className="leading-[0.9] tracking-tight">
            <span className="hero-name-outline block text-5xl font-extrabold sm:text-7xl lg:text-8xl">
              Jignesh
            </span>
            <span className="hero-name-fill mt-1 block text-5xl font-extrabold sm:text-7xl lg:text-8xl">
              Vankar
            </span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-white">
              Web Developer
            </span>
            <span className="rounded-full border border-primary/30 bg-background/70 px-3.5 py-1.5 text-sm font-semibold text-primary backdrop-blur">
              WordPress Developer
            </span>
          </div>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg lg:mx-0">
            I design and build clean, responsive websites that help businesses look sharp and convert visitors into clients.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
            <Button
              onClick={handleDownloadResume}
              className="w-full rounded-xl bg-primary px-7 py-6 text-base font-semibold text-white shadow-elegant transition-colors hover:bg-primary/90 sm:w-auto"
            >
              <Download className="mr-2 h-4 w-4" />
              Download Resume
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              onClick={handleGetInTouch}
              className="w-full rounded-xl border-2 border-primary bg-white px-7 py-6 text-base font-semibold text-primary hover:bg-primary hover:text-white dark:border-primary dark:bg-transparent dark:text-primary dark:hover:bg-primary dark:hover:text-white sm:w-auto"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Get In Touch
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-primary/15 bg-card/70 px-3 py-1 text-xs font-semibold text-foreground/80 backdrop-blur"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -left-4 -top-4 hidden h-24 w-24 rounded-full bg-primary/20 blur-2xl lg:block" />
          <div className="relative overflow-hidden rounded-[28px] border border-primary/20 bg-card/75 p-5 shadow-elegant backdrop-blur-xl sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-lg font-extrabold text-white shadow-elegant">
                  JV
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground">Jignesh Vankar</p>
                  <p className="text-xs text-muted-foreground">Portfolio 2026</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Available
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-primary/10 bg-background/70 p-3 text-center"
                >
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <div className="text-lg font-bold text-foreground sm:text-2xl">{stat.value}</div>
                  <div className="text-[11px] font-medium text-muted-foreground sm:text-xs">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-primary/10 bg-primary/5 p-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Focus</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                WordPress sites, React interfaces, and PHP backends for client and company projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
