const strengths = [
  {
    title: 'I get productive in unfamiliar domains.',
    body: 'From enterprise AI platforms and energy analytics to multimodal research systems, I develop domain understanding, identify technical constraints and translate complex requirements into practical software solutions.',
  },
  {
    title: 'I follow the problem across the stack.',
    body: 'I work across backend services, APIs, databases, AI pipelines and user-facing applications, using technologies such as Python, C++, Java, FastAPI and React to build cohesive end-to-end solutions.',
  },
  {
    title: 'I own the path to production.',
    body: 'I build with reliability in mind, incorporating automated testing, observability, error handling, performance optimization and CI/CD practices to deliver maintainable software.',
  },
]

const fits = [
  {
    title: 'Backend & Software Engineering',
    body: 'REST APIs, gRPC services, asynchronous workflows, database architecture, authentication, service integrations and reliable application development.',
  },
  {
    title: 'AI Engineering & Agent Infrastructure',
    body: 'LLM-powered applications, agent orchestration, multimodal pipelines, model integrations, token and cost tracking, AI security and real-time voice systems.',
  },
  {
    title: 'Cloud Infrastructure & Platform Engineering',
    body: 'AWS services, containerized applications, resource lifecycle automation, CI/CD, observability and policy-driven resource governance.',
  },
  {
    title: 'Systems & Performance Engineering',
    body: 'Concurrent programming, low-latency systems, algorithm optimization, database performance and efficient data structures.',
  },
]

export default function WhyHireMe() {
  return (
    <section id="contribute" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-violet">what I bring</p>

      <h2 className="mt-2 max-w-7xl font-display text-3xl font-semibold text-ink sm:text-4xl">
        I turn complex problems into reliable engineering solutions.
      </h2>

      <p className="mt-4 max-w-7xl text-mute leading-relaxed">
        I approach engineering challenges by understanding the underlying problem, translating ambiguous
        requirements into measurable objectives, and building solutions that work under real-world constraints.
        My experience spans backend systems, AI infrastructure, cloud services and data pipelines, with an
        emphasis on reliability, scalability and maintainability.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {strengths.map((item, i) => (
          <div key={item.title} className="rounded-3xl border border-line bg-panel p-6 shadow-sm sm:p-7">
            <span className="font-display text-3xl font-bold italic text-gold">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 font-display text-xl font-bold leading-snug text-violet">{item.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-mute">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-pink">where I can contribute</p>
        <div className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {fits.map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-canvas p-5">
              <h3 className="font-display text-lg font-bold text-violet">{item.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-mute">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-10 max-w-7xl border-t border-line pt-6 text-base text-mute">
        As an MS Computer Science candidate graduating in May 2027, I bring hands-on experience building
        production software, AI infrastructure and performance-oriented systems. I am seeking software
        engineering opportunities where I can contribute to technically challenging products and take
        ownership of reliable, scalable solutions.
      </p>
    </section>
  )
}