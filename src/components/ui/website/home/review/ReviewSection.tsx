"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "./styles.css";
import { Pagination } from "swiper/modules";

type Review = {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  rating: number;
  time: string;
  title: string;
  text: string;
};

const reviews: Review[] = [
  {
    id: "r1",
    name: "Jean Dupont",
    role: "Propriétaire",
    rating: 5,
    time: "il y a 2 semaines",
    title: "Service impeccable",
    text: "Enr Services a réparé notre fuite de cuisine rapidement et proprement. L’équipe était ponctuelle, professionnelle et très efficace. Le résultat est parfait.",
  },
  {
    id: "r2",
    name: "Sophie Martin",
    role: "Commerçante",
    rating: 5,
    time: "il y a 2 semaines",
    title: "Intervention rapide",
    text: "Du premier appel à la réparation finale, tout s’est déroulé sans stress. Le problème de canalisation a été réglé en un rien de temps.",
  },
  {
    id: "r3",
    name: "Lucas Bernard",
    role: "Gestionnaire immobilier",
    rating: 5,
    time: "il y a 2 semaines",
    title: "Service fiable",
    text: "Nous faisons régulièrement appel à Enr Services pour nos bâtiments. Leur équipe est toujours réactive et le travail est fait correctement dès la première visite.",
  },
  {
    id: "r4",
    name: "Camille Lefèvre",
    role: "Propriétaire",
    rating: 5,
    time: "il y a 3 semaines",
    title: "Très professionnel",
    text: "Ils ont remplacé notre chauffe-eau et vérifié toute l’installation. Travail propre, conseils clairs et aucun problème depuis.",
  },
  {
    id: "r5",
    name: "Pierre Moreau",
    role: "Locataire",
    rating: 5,
    time: "il y a 3 semaines",
    title: "Problème résolu",
    text: "Une canalisation bouchée qui causait des dégâts a été réparée le jour même. Service rapide et très rassurant.",
  },
  {
    id: "r6",
    name: "Élodie Garnier",
    role: "Gérante de boutique",
    rating: 5,
    time: "il y a 2 semaines",
    title: "Excellente assistance",
    text: "Une fuite urgente dans notre local a été prise en charge immédiatement. L’équipe a tout réparé sans interrompre notre activité.",
  },
  {
    id: "r7",
    name: "Capucine Thibault",
    role: "Propriétaire",
    rating: 5,
    time: "il y a 2 semaines",
    title: "Travail de qualité",
    text: "Remplacement complet de la plomberie de salle de bain. Tout fonctionne parfaitement et les finitions sont propres et soignées.",
  },
];

const Stars = ({ rating }: { rating: number }) => {
  const total = 5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const ReviewCard = ({ review }: { review: Review }) => {
  return (
    <div className="rounded-2xl md:h-[270px] bg-white shadow-sm ring-1 ring-black/5 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600">
            {review.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{review.name}</p>
            <p className="text-xs text-gray-500">{review.role}</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs text-gray-500">{review.time}</span>
          <Stars rating={review.rating} />
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-base font-semibold text-gray-900">
          {review.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {review.text}
        </p>
      </div>
    </div>
  );
};

const ReviewSection = () => {
  return (
    <div className="bg-[#F6F2EE] py-28">
      <div className="flex items-center justify-center text-center mb-10">
        <h1 className="text-3xl font-bold max-w-md">Retour de nos clients</h1>
      </div>
      <div className="px-5">
        <Swiper
          slidesPerView={1}
          spaceBetween={50}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 24 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 50 },
            1280: { slidesPerView: 4, spaceBetween: 50 },
          }}
          pagination={{ clickable: true, el: ".reviews-pagination" }}
          modules={[Pagination]}
          className="mySwiper"
        >
          {reviews.map((r) => (
            <SwiperSlide key={r.id}>
              <ReviewCard review={r} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="reviews-pagination" />
      </div>
    </div>
  );
};

export default ReviewSection;
