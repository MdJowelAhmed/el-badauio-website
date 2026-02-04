"use client";

import Container from "@/components/layout/Container";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { usePreviousProjectsQuery } from "@/redux/apiSlices/projectSlice";
import Loading from "@/app/loading";
import { getImageUrl } from "@/utils/getImageUrl";
import Link from "next/link";

const OurProjects = () => {
  const { data: previousProjects, isLoading } =
    usePreviousProjectsQuery(undefined);

  if (isLoading)
    return (
      <div>
        <Loading />
      </div>
    );

  const projectsData = previousProjects?.data || [];
  console.log(projectsData);

  return (
    <div>
      <div className="bg-[#EFF9FF]">
        <Container>
          <div className="md:pb-40 md:pt-20 md:space-y-40 space-y-10 pt-10 pb-20">
            <h1 className="md:text-4xl text-2xl text-center mb-20 font-bold text-gray-800 my-5">
              Our Projects
            </h1>
            <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 w-full">
              <div className="md:w-[50%]">
                <h1 className="md:text-2xl text-xl font-bold text-gray-800 my-5">
                  {projectsData?.[0]?.title || "-"}
                </h1>
                <p className="my-10 line-clamp-7">
                  {projectsData?.[0]?.description || "-"}
                </p>
                <Link href={`/project/${projectsData?.[0]?._id}`}>
                  <button className="bg-[#F22542] flex cursor-pointer hover:bg-[#F22542]/80 text-white gap-4 px-4 py-4 rounded-md text-base font-medium transition-colors duration-200 mt-4">
                    View Details <MoveRight />
                  </button>
                </Link>
              </div>
              <div className="md:w-[50%] md:mt-0">
                <Image
                  src={getImageUrl(projectsData?.[0]?.afterImage)}
                  alt="Project 1"
                  width={500}
                  height={400}
                  unoptimized
                  className="w-full md:h-[400px] h-[300px] object-cover md:rounded-tl-[100px] rounded-tl-[50px] md:rounded-br-[100px] rounded-br-[50px]"
                />
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full">
              <div className="md:w-[50%]">
                <Image
                  src={getImageUrl(projectsData?.[1]?.afterImage)}
                  alt="Project 2"
                  width={500}
                  height={400}
                  unoptimized
                  className="w-full md:h-[400px] h-[300px] object-cover md:rounded-tl-[100px] rounded-tl-[50px] md:rounded-br-[100px] rounded-br-[50px]"
                />
              </div>
              <div className="md:w-[50%] md:mt-0">
                <h1 className="text-2xl font-bold text-gray-800 my-5">
                  {projectsData?.[1]?.title || "-"}
                </h1>
                <p className="my-10 line-clamp-7">
                  {projectsData?.[1]?.description || "-"}
                </p>
                <Link href={`/project/${projectsData?.[1]?._id}`}>
                  <button className="bg-[#0E81C5] flex cursor-pointer hover:bg-[#0E81C5]/80 text-white gap-4 px-4 py-4 rounded-md text-base font-medium transition-colors duration-200 mt-4">
                    View Details <MoveRight />
                  </button>
                </Link>
              </div>
            </div>
            {projectsData?.[2] && (
              <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 w-full">
                <div className="md:w-[50%]">
                  <h1 className="text-2xl font-bold text-gray-800 my-5">
                    {projectsData?.[2]?.title || "-"}
                  </h1>
                  <p className="my-10 line-clamp-7">
                    {projectsData?.[2]?.description || "-"}
                  </p>
                  <Link href={`/project/${projectsData?.[2]?._id}`}>
                    <button className="bg-[#F2B705] flex hover:bg-[#F2B705]/80 text-black cursor-pointer gap-4 px-4 py-4 rounded-md text-base font-medium transition-colors duration-200 mt-4">
                      View Details <MoveRight />
                    </button>
                  </Link>
                </div>
                <div className="md:w-[50%] md:mt-0">
                  <Image
                    src={getImageUrl(projectsData?.[2]?.afterImage)}
                    alt="Project 3"
                    width={500}
                    height={500}
                    unoptimized
                    className="w-full md:h-[400px] h-[300px] object-cover md:rounded-tl-[100px] rounded-tl-[50px] md:rounded-br-[100px] rounded-br-[50px]"
                  />
                </div>
              </div>
            )}
            {projectsData?.[3] && (
              <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full">
                <div className="w-full md:w-[50%] md:mt-0">
                  <Image
                    src={getImageUrl(projectsData?.[3]?.afterImage)}
                    alt="Project 4"
                    width={500}
                    height={400}
                    unoptimized
                    className="w-full md:h-[400px] h-[300px] object-cover md:rounded-tl-[100px] rounded-tl-[50px] md:rounded-br-[100px] rounded-br-[50px]"
                  />
                </div>
                <div className="w-full md:w-[50%] md:mt-0">
                  <h1 className="text-2xl font-bold text-gray-800 my-5">
                    {projectsData?.[3]?.title || "-"}
                  </h1>
                  <p className="my-10 line-clamp-7">
                    {projectsData?.[3]?.description || "-"}
                  </p>
                  <Link href={`/project/${projectsData?.[3]?._id}`}>
                    <button className="bg-[#F22542] flex cursor-pointer hover:bg-[#F22542]/80 text-white gap-4 px-4 py-4 rounded-md text-base font-medium transition-colors duration-200 mt-4">
                      View Details <MoveRight />
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Container>
      </div>
      <div className="flex items-center my-10 justify-center">
        <Link href="/estimate-my-work">
          <button className="bg-[#2941A1] text-center cursor-pointer hover:bg-[#2941A1]/80 text-white gap-4 px-4 py-4 rounded-md text-base font-medium transition-colors duration-200 mt-4">
            Estimate Your Projects
          </button>
        </Link>
      </div>
    </div>
  );
};

export default OurProjects;
