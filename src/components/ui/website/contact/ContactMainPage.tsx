import contactImage from "@/assets/home/projectImage.png";
import Image from "next/image";
import ContactForm from "./ContactForm";

const ContactMainPage = () => {
  return (
    <div>
      <div className="relative h-72 lg:h-[650px] w-full overflow-hidden">
        <Image
          src={contactImage}
          alt="Luxurious living room background"
          fill
          priority
          className="object-cover rounded-bl-[50px] lg:rounded-bl-[200px]"
        />
        <div className="absolute bg-white px-4 md:px-6 py-4 md:py-6 lg:px-8 lg:py-7 rounded-2xl xl:-bottom-20 -bottom-10 md:-bottom-16 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <h1 className="text-xl md:text-2xl md:text-4xl font-semibold">Contact Us</h1>
        </div>
      </div>
      <ContactForm />
    </div>
  );
};

export default ContactMainPage;
