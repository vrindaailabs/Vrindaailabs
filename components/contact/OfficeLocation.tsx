import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function OfficeLocation() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Office Location
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Find Us in Bengaluru
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Vrinda AI Labs is based in Bengaluru, Karnataka. If you would like
            to meet in person, please contact us and schedule an appointment
            before visiting.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          <Card className="border border-slate-200">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
                Vrinda AI Labs
              </p>

              <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                Bengaluru, Karnataka
              </h3>
            </div>

            <div className="mt-8 space-y-6 text-gray-700">
              <div>
                <p className="font-semibold text-slate-900">
                  Location
                </p>

                <p className="mt-1 leading-7">
                  Bengaluru, Karnataka
                  <br />
                  India
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  Email
                </p>

                <p className="mt-1 leading-7">
                  contact@vrindaailabs.com
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  Phone
                </p>

                <p className="mt-1 leading-7">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bengaluru%2C%20Karnataka%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg">
                  Open in Google Maps
                </Button>
              </a>
            </div>
          </Card>

          <div className="min-h-[400px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg sm:min-h-[500px]">
            <iframe
              title="Vrinda AI Labs location in Bengaluru"
              src="https://www.google.com/maps?q=Bengaluru,+Karnataka,+India&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              className="min-h-[400px] border-0 sm:min-h-[500px]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}