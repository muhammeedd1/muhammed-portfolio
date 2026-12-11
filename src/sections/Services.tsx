import { ArrowRight, Check } from 'lucide-react';
import { services } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { ButtonLink } from '../components/Button';

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32" aria-labelledby="services-title">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <SectionHeader
            id="services-title"
            index="07"
            label="What I can help with"
            title="Small, well-scoped data & ML work."
            intro="Open to small projects, junior opportunities, and collaborations. I take on work my current skills genuinely support, and I'm upfront about scope before starting."
          />
          <Reveal>
            <div className="card p-6">
              <p className="eyebrow mb-3">Good fit</p>
              <p className="text-sm leading-relaxed text-fg-muted">
                Well-defined tasks — a dataset to clean and analyse, a baseline model to train and evaluate, or a trained model
                that needs a simple API. Not a fit for complex production or enterprise AI systems at this stage.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-8">
            <ButtonLink href="/#contact" variant="primary">
              Discuss a project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.04}>
              <div className="group flex gap-5 py-5 sm:py-6">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.02] transition-colors group-hover:border-accent/40">
                  <Check className="h-3.5 w-3.5 text-accent" />
                </span>
                <div>
                  <h3 className="font-medium tracking-tight text-fg">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{s.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
