import Container from "@/components/layout/Container";
import FloatingHeading from "./FloatingHeading";
import Link from "next/link";

const featureItems = [
  {
    title: "Installation d’équipements",
    desc: "Pose et remplacement de chaudières, pompes à chaleur, chauffe-eau et systèmes de climatisation. Des installations réalisées dans les règles de l’art, adaptées à votre logement et aux normes en vigueur.",
  },
  {
    title: "Entretien & maintenance",
    desc: "Entretien régulier et dépannage de chaudières, climatisations et équipements de chauffage. Un suivi sérieux pour garantir la sécurité, la performance et la longévité de vos installations.",
  },
  {
    title: "Création & rénovation de salles de bain",
    desc: "Réalisation complète de salles de bain, du réseau de plomberie à l’installation des équipements sanitaires. Un travail soigné, fonctionnel et durable, pensé pour le confort quotidien.",
  },
];

const EstimateYourWorkMain = () => {
  return (
    <div className="my-10 mb-20">
      <Container>
        <div className="relative">
          <FloatingHeading />
        </div>

        <div className="bg-orange-50 p-4 rounded-2xl max-w-2xl mx-auto">
          <p className="text-center text-lg rounded-lg sm:text-xl bg-white p-7 font-medium text-gray-700">
            Obtenez gratuitement et instantanément une estimation du coût de
            votre projet. Cela vous permet d’avoir une référence pour planifier
            votre projet, sans aucun engagement.
          </p>
        </div>

        <div className="flex items-center justify-center">
          <Link href="/estimate-my-work">
            <button className="bg-[#F22542] hover:bg-[#F22542]/80 text-white block px-4 py-4 rounded-md text-base font-medium transition-colors duration-200 mt-2">
              Estimez votre projet
            </button>
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureItems.map((item) => (
            <div key={item.title}>
              <div
                className={`rounded-2xl shadow-[0_8px_0_#e5e7eb] border bg-gray-50 border-gray-100 hover:bg-[#0E81C5] hover:text-white transition-colors duration-200 min-h-64 h-full w-full flex items-center justify-center text-center p-8`}
              >
                <div>
                  <h3 className={`text-xl font-semibold`}>{item.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed`}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default EstimateYourWorkMain;
