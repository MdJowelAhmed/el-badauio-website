import api from "../api/baseApi";

const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    updateUserDetails: builder.mutation({
      query: (data) => ({
        url: "/users/profile",
        method: "PATCH",
        body: data,
      }),
    }),
  }),
});

export const { useUpdateUserDetailsMutation } = userApi;
