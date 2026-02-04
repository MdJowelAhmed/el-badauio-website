import api from "../api/baseApi";

const categoryApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllCategories: builder.query({
      query: () => ({
        url: "/categories",
        method: "GET",
      }),
    }),

    getQuestionsByCategory: builder.query({
      query: (categoryId) => ({
        url: `/questions/categories/${categoryId}`,
        method: "GET",
      }),
    }),

    // subcategory
    getAllSubcategories: builder.query({
      query: () => ({
        url: "/subcategories",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetAllCategoriesQuery,
  useGetQuestionsByCategoryQuery,

  useGetAllSubcategoriesQuery,
} = categoryApi;
