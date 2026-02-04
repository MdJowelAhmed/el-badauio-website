"use client";

import Loading from "@/app/loading";
import Container from "@/components/layout/Container";
import { useGetSinglePreviousProjectQuery } from "@/redux/apiSlices/projectSlice";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";
import ContactSection from "../ContactSection";
import bgImage from "@/assets/home/projectImage.png";

// Helper to extract YouTube video ID
const getYouTubeId = (url: string) => {
  const match = url?.match(
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
  );
  return match ? match[1] : null;
};

const SingleProjectDetails = ({ id }: { id: string }) => {
  const { data: projectData, isLoading } = useGetSinglePreviousProjectQuery(id);
  const [showVideo, setShowVideo] = useState(false);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading />
      </div>
    );

  const project = projectData?.data;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Project not found</p>
      </div>
    );
  }

  const beforeImage = getImageUrl(project.beforeImage);
  const afterImage = getImageUrl(project.afterImage);
  const mainImage = getImageUrl(project.image);
  const videoId = getYouTubeId(project.video);
  const formattedDate = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="mb-20">
      <div className="relative h-72 lg:h-[650px] w-full overflow-hidden mb-20">
        <Image
          src={bgImage}
          alt="Luxurious living room background"
          fill
          priority
          className="object-cover rounded-bl-[50px] lg:rounded-bl-[200px]"
        />
        <div className="absolute bg-white px-2 md:px-4 py-2 md:py-4 lg:px-8 lg:py-7 rounded-2xl -bottom-16 lg:-bottom-20 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <h1 className=" md:text-xl lg:text-4xl pb-1 font-semibold">
            {project.title}
          </h1>
        </div>
      </div>

      <Container>
        {/* Before / After Section */}
        {(project.beforeImage || project.afterImage) && (
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative overflow-hidden rounded-2xl">
              {/* Before Image */}
              <div className="relative border rounded-2xl">
                <span className="absolute top-4 left-4 z-10 bg-white px-4 py-2 rounded-full text-[#F22542] font-semibold text-lg shadow-md">
                  Before
                </span>
                <div className="relative aspect-4/3 w-full overflow-hidden">
                  <Image
                    src={getImageUrl(beforeImage) || getImageUrl(mainImage)}
                    alt="Before"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* After Image */}
              <div className="relative border rounded-2xl">
                <span className="absolute top-4 right-4 z-10 bg-white px-4 py-2 rounded-full text-green-600 font-semibold text-lg shadow-md">
                  After
                </span>
                <div className="relative aspect-4/3 w-full overflow-hidden">
                  <Image
                    src={getImageUrl(afterImage) || getImageUrl(mainImage)}
                    alt="After"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Center Divider */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-white transform -translate-x-1/2 z-10" />
            </div>
          </div>
        )}

        {/* Title & Description */}
        <div className="max-w-4xl mb-12">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-3">
            {project.title}
          </h1>
          {formattedDate && (
            <p className="text-sm text-gray-400 mb-6">{formattedDate}</p>
          )}
          <div className="text-gray-600 leading-relaxed space-y-4">
            {project.description
              ?.split("\r\n\r\n")
              .map((paragraph: string, idx: number) => (
                <p key={idx}>{paragraph}</p>
              ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mb-16">
          <Link href="/estimate-my-work">
            <button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white font-medium px-8 py-4 rounded-lg transition-colors duration-200">
              Estimate Your Projects
            </button>
          </Link>
        </div>

        {/* Video Section */}
        {project?.video && (
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            {!showVideo ? (
              <div
                className="relative aspect-video w-full cursor-pointer group"
                onClick={() => setShowVideo(true)}
              >
                {/* Video Thumbnail */}
                <Image
                  src={
                    mainImage ||
                    (videoId
                      ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                      : mainImage || "")
                  }
                  alt="Video thumbnail"
                  fill
                  className="object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200" />
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/90 group-hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110">
                    <Play
                      className="w-8 h-8 text-gray-800 ml-1"
                      fill="currentColor"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-video w-full">
                <iframe
                  src={
                    videoId
                      ? `https://www.youtube.com/embed/${videoId}?autoplay=1`
                      : project.video
                  }
                  title="Project Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        )}

        <ContactSection />
      </Container>
    </div>
  );
};

export default SingleProjectDetails;
