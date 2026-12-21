import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
export const faqApi = createApi({
  reducerPath: "faqApi",
  baseQuery:  fetchBaseQuery({
     baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.game4funpcs.com", 
    // baseUrl: "http://3.150.169.176/",
    prepareHeaders: (headers) => {
      if (Cookies.get("token")) {
        headers.set("Authorization", `Bearer ${Cookies.get("token")}`);
      }
      return headers;
    },
  }), 
  endpoints: (builder) => ({
    // addProduct: builder.mutation<any, { name: string; price: number; [key: string]: any }>({
    //   query: (body) => ({
    //     url: "/products",
    //     method: "POST",
    //     body,
    //   }),
    //   invalidatesTags: ["Product"],
    // }),

    getFaq: builder.query<GetFaqsResponse, void>({
      query: () => `/setting/getAllFaqs`,
    }),
  }),
});

export const {
useGetFaqQuery
} = faqApi;
