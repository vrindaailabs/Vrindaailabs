import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";

const schedule = [
  { day: "Monday", hours: "9:00 AM – 6:00 PM" },
  { day: "Tuesday", hours: "9:00 AM – 6:00 PM" },
  { day: "Wednesday", hours: "9:00 AM – 6:00 PM" },
  { day: "Thursday", hours: "9:00 AM – 6:00 PM" },
  { day: "Friday", hours: "9:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "By Appointment" },
  { day: "Sunday", hours: "Closed" },
];

export default function BusinessHours() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Business Hours
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            When You Can Reach Us
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Our regular business hours are listed below. You can also use the
            contact form to share your requirements at any time.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl sm:mt-16">
          <Card className="overflow-hidden border border-slate-200 p-0 shadow-sm">
            {schedule.map((item, index) => {
              const isClosed = item.hours === "Closed";
              const isAppointment =
                item.hours === "By Appointment";

              return (
                <div
                  key={item.day}
                  className={`flex items-center justify-between gap-6 px-6 py-5 sm:px-8 ${
                    index !== schedule.length - 1
                      ? "border-b border-slate-200"
                      : ""
                  }`}
                >
                  <span className="font-semibold text-slate-900">
                    {item.day}
                  </span>

                  <span
                    className={`text-right text-sm font-medium sm:text-base ${
                      isClosed
                        ? "text-gray-400"
                        : isAppointment
                          ? "text-blue-600"
                          : "text-gray-700"
                    }`}
                  >
                    {item.hours}
                  </span>
                </div>
              );
            })}
          </Card>
        </div>
      </Container>
    </section>
  );
}