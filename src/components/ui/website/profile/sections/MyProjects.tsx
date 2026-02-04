"use client";

import Loading from "@/app/loading";
import { useGetMyProjectsQuery } from "@/redux/apiSlices/projectSlice";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { useState } from "react";
import ProjectDetailsModal from "./components/ProjectDetailsModal";
import AppointmentModal from "./components/AppointmentModal";

const ITEMS_PER_PAGE = 3;

export default function MyProjects() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);

  const {
    data: myProjects,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetMyProjectsQuery({ page: currentPage, limit: ITEMS_PER_PAGE });

  if (isLoading) {
    return (
      <div>
        <Loading />
      </div>
    );
  }

  const projects = myProjects?.data || [];
  const pagination = myProjects?.pagination;
  const totalPages = pagination?.totalPage || 1;

  const e: any = error as any;
  const errorMessage =
    e?.data?.message || e?.error || "Failed to load projects";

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
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">My Projects</h1>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors"
        >
          Refresh
        </button>
      </div>

      {isError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-600">
          No projects found
        </div>
      ) : (
        <>
          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {projects.map((p: any) => (
              <div
                key={p._id}
                className="rounded-xl border border-gray-200 bg-white p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-gray-900 line-clamp-1">
                      {p.projectName}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{p._id}</div>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-medium ${badgeClass(
                      p.status
                    )}`}
                  >
                    {p.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Total with VAT</span>
                  <span className="font-medium text-gray-900">
                    {fmtAmount(p.totalWithVat)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Created</span>
                  <span className="text-gray-700">{fmtDate(p.createdAt)}</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex justify-end">
                  <button
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium transition-colors"
                    onClick={() => {
                      setSelectedId(p._id);
                      setOpen(true);
                    }}
                  >
                    <Eye className="h-4 w-4" /> View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500">
                  <th className="px-6 py-4">Project</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Total With VAT</th>
                  <th className="px-6 py-4">Created</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p: any) => (
                  <tr key={p._id} className="border-t border-gray-100">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {p.projectName}
                      </div>
                      <div className="text-xs text-gray-500">{p._id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${badgeClass(
                          p.status
                        )}`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-900">
                        {fmtAmount(p.totalWithVat)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">
                        {fmtDate(p.createdAt)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium transition-colors"
                        onClick={() => {
                          setSelectedId(p._id);
                          setOpen(true);
                        }}
                      >
                        <Eye className="h-4 w-4" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Pagination Controls */}
      {pagination && totalPages > 0 && (
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500">
            Showing {projects.length} of {pagination.total} projects
          </div>
          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1 || isFetching}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {(() => {
                const getVisiblePages = () => {
                  if (totalPages <= 3) {
                    return Array.from({ length: totalPages }, (_, i) => i + 1);
                  }

                  if (currentPage === 1) {
                    return [1, 2, "...", totalPages];
                  }

                  if (currentPage === totalPages) {
                    return [1, "...", totalPages - 1, totalPages];
                  }

                  // If closer to start
                  if (currentPage === 2) {
                    return [1, 2, 3, "...", totalPages];
                  }

                  // If closer to end
                  if (currentPage === totalPages - 1) {
                    return [
                      1,
                      "...",
                      totalPages - 2,
                      totalPages - 1,
                      totalPages,
                    ];
                  }

                  return [1, "...", currentPage, "...", totalPages];
                };

                return getVisiblePages().map((page, idx) => {
                  if (page === "...") {
                    return (
                      <span
                        key={`ellipsis-${idx}`}
                        className="px-1 text-gray-400 text-sm"
                      >
                        ...
                      </span>
                    );
                  }
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(Number(page))}
                      disabled={isFetching}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                      } disabled:opacity-50`}
                    >
                      {page}
                    </button>
                  );
                });
              })()}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || isFetching}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Loading Overlay for Page Transitions */}
      {isFetching && !isLoading && (
        <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg px-6 py-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-gray-700">Loading...</span>
            </div>
          </div>
        </div>
      )}

      {/* Project Details Modal */}
      <ProjectDetailsModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedId(null);
        }}
        selectedId={selectedId}
        onOpenAppointment={() => setAppointmentModalOpen(true)}
      />

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
      />
    </div>
  );
}
