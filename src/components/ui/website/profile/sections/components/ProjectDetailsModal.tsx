import {
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  User,
  X,
  Plus,
} from "lucide-react";
import { useGetProjectByIdQuery } from "@/redux/apiSlices/projectSlice";
import { getImageUrl } from "@/utils/getImageUrl";

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedId: string | null;
  onOpenAppointment: () => void;
}

export default function ProjectDetailsModal({
  isOpen,
  onClose,
  selectedId,
  onOpenAppointment,
}: ProjectDetailsModalProps) {
  const {
    data: projectById,
    isFetching: isFetchingDetail,
    isError: isDetailError,
    error: detailError,
  } = useGetProjectByIdQuery(selectedId ?? "", { skip: !selectedId });

  if (!isOpen) return null;

  const fmtAmount = (n: number) =>
    new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(Number(n || 0));

  const fmtDate = (d?: string) => (d ? new Date(d).toLocaleString() : "");

  const badgeClass = (status?: string) => {
    switch (status) {
      case "NEW":
        return "bg-amber-100 text-amber-700";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-700";
      case "COMPLETED":
        return "bg-emerald-100 text-emerald-700";
      case "CANCELLED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-white/90 backdrop-blur-md shadow-2xl ring-1 ring-black/10">
        <div className="h-1.5 w-full bg-linear-to-r from-[#2c8fc9] to-[#2941A1] rounded-t-3xl" />
        <div className="flex items-center justify-between px-6 py-5">
          <h4 className="text-base font-semibold text-gray-900">
            Project Details
          </h4>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#2c8fc9] hover:bg-[#2c8fc9]/90 text-white text-sm font-medium transition-colors"
              onClick={onOpenAppointment}
            >
              <Plus className="h-4 w-4" />
              Add Appointment
            </button>
            <button
              type="button"
              className="p-2 rounded-full hover:bg-gray-100"
              onClick={onClose}
              aria-label="Close"
            >
              <X className="h-5 w-5 text-gray-700" />
            </button>
          </div>
        </div>
        <div className="px-6 pb-6">
          {isFetchingDetail ? (
            <div className="py-10 text-center text-gray-600">Loading...</div>
          ) : isDetailError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {(detailError as any)?.data?.message ||
                (detailError as any)?.error ||
                "Failed to load project details"}
            </div>
          ) : (
            (() => {
              const d: any = projectById?.data || {};
              const name = [d.firstName, d.lastName].filter(Boolean).join(" ");
              return (
                <div className="space-y-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-lg font-semibold text-gray-900">
                        {d.projectName}
                      </div>
                      <div className="text-xs text-gray-500">
                        {d.projectCode}
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${badgeClass(
                        d.status
                      )}`}
                    >
                      {d.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {name && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1.5 text-xs text-gray-700">
                        <User className="h-3.5 w-3.5" /> {name}
                      </span>
                    )}
                    {d.email && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1.5 text-xs text-gray-700">
                        <Mail className="h-3.5 w-3.5" /> {d.email}
                      </span>
                    )}
                    {d.phone && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1.5 text-xs text-gray-700">
                        <Phone className="h-3.5 w-3.5" /> {d.phone}
                      </span>
                    )}
                    {d.postalCode !== undefined && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1.5 text-xs text-gray-700">
                        <MapPin className="h-3.5 w-3.5" /> {d.postalCode}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl ring-1 ring-black/5 bg-white px-4 py-3">
                      <div className="text-xs text-gray-500">
                        Total (without VAT)
                      </div>
                      <div className="mt-1 text-sm font-medium text-gray-900">
                        {fmtAmount(d.totalWithoutVat)}
                      </div>
                    </div>
                    <div className="rounded-xl ring-1 ring-black/5 bg-white px-4 py-3">
                      <div className="text-xs text-gray-500">
                        Total (with VAT)
                      </div>
                      <div className="mt-1 text-sm font-medium text-gray-900">
                        {fmtAmount(d.totalWithVat)}
                      </div>
                    </div>
                  </div>
                  {Array.isArray(d.estimate) && d.estimate.length > 0 && (
                    <div className="rounded-2xl bg-white ring-1 ring-black/5">
                      <div className="flex items-center justify-between px-4 py-3">
                        <span className="text-sm font-semibold text-gray-900">
                          Estimate
                        </span>
                        <span className="text-xs text-gray-500">
                          {d.estimate.length} files
                        </span>
                      </div>
                      <div className="divide-y divide-gray-100">
                        {d.estimate.map((e: any) => (
                          <div
                            key={e._id}
                            className="flex items-center justify-between px-4 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-[#2c8fc9]/10 flex items-center justify-center text-[#2c8fc9]">
                                <FileText className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {e.kind}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {fmtDate(e.createdAt)}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-semibold text-gray-900">
                                {fmtAmount(e.totalWithVat)}
                              </span>
                              {e.pdfUrl && (
                                <a
                                  href={getImageUrl(e.pdfUrl)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2941A1] text-white text-xs hover:bg-[#2941A1]/90"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                  View PDF
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {Array.isArray(d.files) && d.files.length > 0 && (
                    <div>
                      <div className="text-xs text-gray-500 mb-2">Files</div>
                      <div className="flex flex-wrap gap-3">
                        {d.files.map((f: string) => (
                          <img
                            key={f}
                            src={getImageUrl(f)}
                            alt="Project file"
                            className="h-20 w-20 rounded-lg object-cover ring-1 ring-black/10"
                            width={40}
                            height={40}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="text-xs text-gray-500">
                    Created: {fmtDate(d.createdAt)}
                  </div>
                </div>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
}
