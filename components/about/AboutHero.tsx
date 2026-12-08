import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-slate-50 via-white to-blue-50 py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge text="About Vrinda AI Labs" />

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Intelligence That Works
            <br />
            for Real Business Needs
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-7 text-gray-600 sm:mt-8 sm:text-lg sm:leading-8">
            Vrinda AI Labs is an AI and technology company focused on building
            practical artificial intelligence, intelligent automation, and
            modern software solutions that help businesses reduce repetitive
            work, improve operational efficiency, and build smarter digital
            capabilities.
          </p>

          <div className="mx-auto mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-slate-700 sm:mt-12">
            <span>Artificial Intelligence</span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span>Intelligent Automation</span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span>Enterprise Software</span>
          </div>
        </div>
      </Container>
    </section>
  );
}