import { Clock, MapPinned } from "lucide-react";

export default function AppointmentInfo() {
  return (
    <>
      <h2 className="text-center text-xl font-semibold text-gray-900 mb-6">
        1st telephone exchange for Your work
      </h2>

      {/* Info Pills */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="h-4 w-4" />
          <span>15 min</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPinned className="h-4 w-4" />
          <span>Enr Services are calling you</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-center text-sm text-gray-600 mb-8 px-4">
        We call you to discuss your projects and answer your questions.
        According to the case, we can make the question remotely or arrange a
        technical on-site visit. Whole free of charge and for all types of work.
      </p>
    </>
  );
}
