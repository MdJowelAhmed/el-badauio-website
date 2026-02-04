import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "https://07gmv2x0-5000.inc1.devtunnels.ms/api/v1",
  // baseUrl: "https://sohag500.binarybards.online/api/v1",
  prepareHeaders: (headers) => {
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");

    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

const api = createApi({
  reducerPath: "api",
  baseQuery,
  endpoints: () => ({}),
  tagTypes: [],
});

export const { reducer } = api;
export default api;

export const imageUrl = "https://07gmv2x0-5000.inc1.devtunnels.ms/";
// export const imageUrl = "https://sohag500.binarybards.online/";
