import api from "../api/baseApi";

const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
    }),

    googleLogin: builder.mutation({
      query: () => ({
        url: "/auth/google",
        method: "GET",
      }),
    }),

    register: builder.mutation({
      query: (data) => ({
        url: "/users/",
        method: "POST",
        body: data,
      }),
    }),

    forgetPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/forget-password",
        method: "POST",
        body: data,
      }),
    }),

    changePassword: builder.mutation({
      query: (value) => {
        return {
          method: "POST",
          url: "/auth/change-password",
          body: value,
        };
      },
    }),

    otpVerify: builder.mutation({
      query: (data) => {
        return {
          method: "POST",
          url: "/auth/verify-email",
          body: data,
          headers: {
            token: localStorage.getItem("oneTimeToken") || undefined,
          },
        };
      },
    }),

    resetPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: data,
        headers: {
          Authorization:
            localStorage.getItem("forgetOtpMatchToken") || undefined,
        },
      }),
    }),

    getUserProfile: builder.query({
      query: () => ({
        url: "/users/profile",
        method: "GET",
      }),
    }),

    sendContactMessage: builder.mutation({
      query: (data) => ({
        url: "/admin/contact",
        method: "POST",
        body: data,
      }),
    }),

    sendQuickMessage: builder.mutation({
      query: (data) => ({
        url: "/admin/quick-message",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useGoogleLoginMutation,
  useRegisterMutation,
  useForgetPasswordMutation,
  useChangePasswordMutation,
  useOtpVerifyMutation,
  useResetPasswordMutation,
  useGetUserProfileQuery,
  useSendContactMessageMutation,
  useSendQuickMessageMutation,
} = authApi;
