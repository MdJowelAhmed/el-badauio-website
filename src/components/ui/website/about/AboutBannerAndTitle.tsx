import aboutBanner from "@/assets/home/projectImage.png";
import Container from "@/components/layout/Container";
import Image from "next/image";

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

const AboutBannerAndTitle = () => {
  return (
    <div>
      <div className="relative">
        <Image
          src={aboutBanner}
          alt="About Us Banner"
          width={9771200}
          height={9797600}
          className="w-full h-72 lg:h-[700px] rounded-bl-[50px] lg:rounded-bl-[200px] object-cover"
        />
        <div className="absolute xl:-bottom-16 -bottom-[30px] md:-bottom-10 lg:-bottom-[60px] rounded-t-3xl bg-white py-4 md:py-6 px-4 md:px-6 lg:py-10 lg:px-14 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl md:text-2xl lg:text-4xl font-semibold shadow-sm">
          <h1>About Us</h1>
        </div>
      </div>

      <Container>
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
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

export default AboutBannerAndTitle;
