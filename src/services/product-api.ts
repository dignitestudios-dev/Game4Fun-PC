import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.game4funpcs.com", 
  // baseUrl: "http://3.150.169.176/",
  prepareHeaders: (headers) => {
    if (Cookies.get("token")) {
      headers.set("Authorization", `Bearer ${Cookies.get("token")}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: typeof baseQuery = async (
  args,
  api,
  extraOptions
) => {
  const result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    Cookies.remove("token");
    window.location.href = "/sign-in";
  }

  return result;
};

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Product", "Cart"],
  endpoints: (builder) => ({
    getAllProducts: builder.query<ProductsResponse, { limit: string }>({
      query: ({ limit }) => `/product/getAllProducts?limit=${limit}`,
      providesTags: ["Product"],
    }),

    getSingleProduct: builder.query<SingleProductResponse, string>({
      query: (id) => `/product/getSingleProduct?productId=${id}`,
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    filterProducts: builder.query<ProductsResponse, Record<string, any>>({  //eslint-disable-line
    

      query: (params) => ({
        url: `/product/filterProducts`,
        method: "GET",
        params,
      }),
      providesTags: ["Product"],
    }),

    getFilters: builder.query<CpuGraphicResponse, void>({
      query: () => "/product/getFilters",
    }),

    addToCart: builder.mutation<
      CartResponse,
      { productId: string; quantity: number; action: string }
    >({
      query: (body) => ({
        url: "/product/addToCart",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),

    aiSuggestion: builder.mutation<
      SystemBenchmark,
      {
        Processor: string;
        GraphicCard: string;
        RAM: string;
        ScreenResolution: string;
        FavoriteGames: string[];
      }
    >({
      query: (body) => ({
        url: "/product/aiSuggestionForm",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),
    aiPcBuilder: builder.mutation<
      BudgetRequirements,
      {
        minBudgetRange: string;
        maxBudgetRange: string;
        cpu: string;
        gpu: string;
        ram: string;
        storage: string;
        motherboard: string;
        cooling: "air" | "aio" | string;
        psu: string;
        caseAndAirflow: string;
        monitor: string;
        games: string[] | string;
        setting: "competitive" | "low" | "high" | "ultra" | "custom" | string;
      }
    >({
      query: (body) => ({
        url: "/product/aiBudgetSuggestionForm",
        method: "POST",
        body,
      }),
    }),

    removeFromCart: builder.mutation<
      RemoveCartResponse,
      { cartId: string; productId: string }
    >({
      query: ({ cartId, productId }) => ({
        url: `/product/removeFromCart?cartId=${cartId}&productId=${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),

    getCart: builder.query<GetCartResponse, void>({
      query: () => "/product/getCart",
      providesTags: ["Cart"],
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetSingleProductQuery,
  useFilterProductsQuery,
  useGetFiltersQuery,
  useAiSuggestionMutation,
  useAddToCartMutation,
  useRemoveFromCartMutation,
  useAiPcBuilderMutation,
  useGetCartQuery,
} = productApi;
