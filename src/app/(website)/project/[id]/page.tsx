import SingleProjectDetails from "@/components/ui/website/home/project/SingleProjectDetails";

const page = ({ params }: { params: { id: string } }) => {
  return (
    <div>
      <SingleProjectDetails id={params.id} />
    </div>
  );
};

export default page;
