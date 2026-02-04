import Image from "next/image";
import logo from "@/assets/home/logo.png";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <Image
          src={logo}
          alt="El Badaoui"
          className="h-16 w-auto animate-pulse"
          priority
        />
        <div className="h-12 w-12">
          <div className="h-12 w-12 rounded-full border-4 border-[#0E81C5] border-t-transparent animate-spin" />
        </div>
      </div>
    </div>
  );
}
