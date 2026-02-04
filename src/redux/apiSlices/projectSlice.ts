import api from "../api/baseApi";

export enum PROJECT_DEADLINE {
  NO_MATTER = "NO_MATTER",
  LESS_THAN_WEEK = "LESS_THAN_WEEK",
  LESS_THAN_MONTH = "LESS_THAN_MONTH",
  MORE_THAN_MONTH = "MORE_THAN_MONTH",
}

const projectApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getMyProjects: builder.query({
      query: ({ page, limit }: { page: number; limit: number }) => ({
        url: `/projects/?page=${page}&limit=${limit}`,
        method: "GET",
      }),
    }),

    getProjectById: builder.query({
      query: (id) => ({
        url: `/projects/${id}`,
        method: "GET",
      }),
    }),

    createNewProject: builder.mutation({
      query: (data) => ({
        url: "/projects/",
        method: "POST",
        body: data,
      }),
    }),

    previousProjects: builder.query({
      query: () => ({
        url: "/previousproject",
        method: "GET",
      }),
    }),

    getSinglePreviousProject: builder.query({
      query: (id) => ({
        url: `/previousproject/${id}`,
        method: "GET",
      }),
    }),

    getBookingSlotByDate: builder.query({
      query: (date) => ({
        url: `/appointments/available-slots?date=${date}`,
        method: "GET",
      }),
    }),

    appointmentProject: builder.mutation({
      query: (data) => ({
        url: "/appointments/book",
        method: "POST",
        body: data,
      }),
    }),

    // estimate
    createEstimate: builder.mutation({
      query: (data) => ({
        url: "/quotes/estimate",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetMyProjectsQuery,
  useGetProjectByIdQuery,
  useCreateNewProjectMutation,
  usePreviousProjectsQuery,
  useGetSinglePreviousProjectQuery,
  useGetBookingSlotByDateQuery,
  useAppointmentProjectMutation,
  useCreateEstimateMutation,
} = projectApi;
