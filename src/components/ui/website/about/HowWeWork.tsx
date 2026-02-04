import Image from "next/image";
import image1 from "@/assets/about/aboutStep1.jpg";
import image2 from "@/assets/about/premium_photo-1683141410787-c4dbd2220487.jpg";
import image3 from "@/assets/about/istockphoto-1185738880-612x612.jpg";
import image4 from "@/assets/about/unnamed.webp";

import icon1 from "@/assets/about/icon1.png";
import icon2 from "@/assets/about/icon2.png";
import icon3 from "@/assets/about/icon3.png";
import icon4 from "@/assets/about/icon4.png";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Concept and Inspection",
    description:
      "Nous commençons par comprendre votre besoin, qu’il s’agisse d’un problème ou d’un projet. Notre expert inspecte les lieux, identifie les points à traiter et vous explique clairement les solutions possibles. Vous savez ainsi exactement ce qui sera réalisé avant le début des travaux.",
    image: image1,
    icon: icon1,
  },
  {
    number: "02",
    title: "Planning the Work",
    description:
      "Les travaux sont présentés dans un devis ou une estimation détaillée, claire et transparente, pour une parfaite compréhension sans surprise.",
    image: image2,
    icon: icon2,
  },
  {
    number: "03",
    title: "Repair and Installation",
    description:
      "Nos experts agréés réalisent les travaux avec soin et précision. Nous respectons les normes de sécurité et utilisons des matériaux durables pour garantir des résultats pérennes.",
    image: image3,
    icon: icon3,
  },
  {
    number: "04",
    title: "Final Check and Satisfaction",
    description:
      "We test everything after completion to ensure proper function. We clean the work area and confirm you are satisfied before closing the job. Your comfort and trust matter to us.",
    image: image4,
    icon: icon4,
  },
];

const HowWeWork = () => {
  return (
    <div className="md:px-[15%] px-5">
      <section className="w-full bg-[#eef6fb] py-16 md:py-24 rounded-[40px] overflow-hidden shadow-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900">
              Notre méthode d’intervention
            </h2>
            <p className="mt-3 text-xs md:text-sm text-gray-600 max-w-2xl mx-auto">
              Nous suivons un processus précis pour vous offrir des services
              irréprochables. Chaque étape est axée sur la qualité, la sécurité
              et votre satisfaction.
            </p>
          </div>

          <div className="space-y-10 md:space-y-16">
            {steps.map((step, idx) => {
              const isImageLeft = idx % 2 === 0;
              return (
                <div
                  key={step.number}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
                >
                  {/* Left column */}
                  {isImageLeft ? (
                    <div className="order-1">
                      <div className="overflow-hidden rounded-[20px] lg:rounded-tl-[40px] lg:rounded-br-[40px] bg-white shadow-sm">
                        <Image
                          width={800}
                          height={600}
                          src={step.image}
                          alt={`${step.title} image`}
                          className="w-full h-[300px] md:h-[400px] object-cover"
                          placeholder="empty"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="order-1 lg:order-1">
                      <div className="max-w-xl mx-auto lg:ml-0 lg:mr-auto">
                        <div className="flex items-center justify-start gap-4 mb-4">
                          <Image
                            width={56}
                            height={56}
                            src={step.icon}
                            alt="icon"
                            className="w-12 h-12 md:w-16 md:h-16 object-contain"
                          />
                          <span className="text-4xl md:text-5xl font-bold text-gray-800 opacity-90">
                            {step.number}
                          </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                          {step.title}
                        </h3>
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Right column */}
                  {isImageLeft ? (
                    <div className="order-2">
                      <div className="max-w-xl mx-auto lg:mr-0 lg:ml-auto">
                        <div className="flex items-center justify-start gap-4 mb-4">
                          <Image
                            width={56}
                            height={56}
                            src={step.icon}
                            alt="icon"
                            className="w-12 h-12 md:w-16 md:h-16 object-contain"
                          />
                          <span className="text-4xl md:text-5xl font-bold text-gray-800 opacity-90">
                            {step.number}
                          </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                          {step.title}
                        </h3>
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="order-2 lg:order-2">
                      <div className="overflow-hidden rounded-[20px] lg:rounded-tl-[40px] lg:rounded-br-[40px] bg-white shadow-sm">
                        <Image
                          width={800}
                          height={600}
                          src={step.image}
                          alt={`${step.title} image`}
                          className="w-full h-[300px] md:h-[400px] object-cover"
                          placeholder="empty"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <div className="my-10 flex items-center justify-center">
        <Link href="/estimate-my-work">
          <button className="bg-[#0e77b4] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#0a69a3] transition-colors duration-200">
            Estimate Your Project
          </button>
        </Link>
      </div>
    </div>
  );
};

export default HowWeWork;
