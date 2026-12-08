import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";

const contactDetails = [
  {
    icon: "📧",
    title: "Email",
    value: "contact@vrindaailabs.com",
    description:
      "For general inquiries, project discussions, and business requirements.",
  },
  {
    icon: "📞",
    title: "Phone",
    value: "+91 8150809644",
    description:
      "Available during our regular business hours for direct discussions.",
  },
  {
    icon: "📍",
    title: "Office",
    value: "Bengaluru, Karnataka, India",
    description:
      "Our base in Bengaluru, with digital collaboration for other locations.",
  },
  {
    icon: "💬",
    title: "Project Discussion",
    value: "Let's Talk",
    description:
      "Share your requirements and start a conversation about your business needs.",
  },
];

export default function ContactInformation() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Contact Information
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Let&apos;s Start a Conversation
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Choose the channel that works best for you or share your
            requirements through our contact form.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:mt-16 xl:grid-cols-4">
          {contactDetails.map((item) => (
            <Card
              key={item.title}
              className="group flex h-full min-h-[250px] flex-col border border-slate-200 bg-white text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition-all duration-300 group-hover:bg-blue-100 group-hover:scale-105 sm:text-4xl">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900 sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 min-h-[48px] text-base font-semibold leading-6 text-blue-600">
                {item.value}
              </p>

              <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}