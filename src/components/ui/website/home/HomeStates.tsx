import Container from "@/components/layout/Container";

type StatItem = { value: string; label: string };

const stats: StatItem[] = [
  { value: "+20", label: "Years Of Experience" },
  { value: "+248", label: "Successful Projects" },
  { value: "+15", label: "Active Projects" },
  { value: "+95%", label: "Happy Customers" },
];

const HomeStates = () => {
  return (
    <section className="bg-[#F22542] text-white py-16">
      <Container>
        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-y-12 w-full">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl md:text-5xl font-semibold">
                  {s.value}
                </div>
                <div className="mt-2 text-sm md:text-base opacity-90">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeStates;
