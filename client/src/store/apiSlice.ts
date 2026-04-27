import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5001/v1',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Food', 'Log', 'Habit', 'AI'],
  endpoints: (builder) => ({
    // Auth
    login: builder.mutation({
      query: (credentials) => ({ url: '/auth/login', method: 'POST', body: credentials }),
    }),
    register: builder.mutation({
      query: (userData) => ({ url: '/auth/register', method: 'POST', body: userData }),
    }),
    
    // User
    getMe: builder.query({
      query: () => '/users/me',
      providesTags: ['User'],
    }),
    getUserStats: builder.query({
      query: () => '/users/me/stats',
      providesTags: ['User'],
    }),
    getWeeklyAnalytics: builder.query({
      query: () => '/users/analytics/weekly',
      providesTags: ['Log'],
    }),

    // Food
    getFoods: builder.query({
      query: (params) => ({ url: '/foods', params }),
      providesTags: ['Food'],
    }),
    searchFoods: builder.query({
      query: (q) => `/foods/search?q=${q}`,
    }),

    // Logs
    getLog: builder.query({
      query: (date) => `/logs/${date}`,
      providesTags: ['Log'],
    }),
    addLogEntry: builder.mutation({
      query: ({ date, mealType, entry }) => ({
        url: `/logs/${date}/meals/${mealType}`,
        method: 'POST',
        body: entry,
      }),
      invalidatesTags: ['Log'],
    }),
    deleteLogEntry: builder.mutation({
      query: ({ date, mealType, entryId }) => ({
        url: `/logs/${date}/meals/${mealType}/${entryId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Log'],
    }),
    updateWater: builder.mutation({
      query: ({ date, water }) => ({
        url: `/logs/${date}/water`,
        method: 'PUT',
        body: { water },
      }),
      invalidatesTags: ['Log'],
    }),

    // Habits
    getHabits: builder.query({
      query: () => '/habits/current',
      providesTags: ['Habit'],
    }),
    toggleHabit: builder.mutation({
      query: ({ habitId, date }) => ({
        url: `/habits/${habitId}/toggle`,
        method: 'PUT',
        body: { date },
      }),
      invalidatesTags: ['Habit'],
    }),

    // Plans
    getPlan: builder.query({
      query: () => '/plans/current',
      providesTags: ['Plan'],
    }),
    generatePlan: builder.mutation({
      query: (preferences) => ({ url: '/plans/generate', method: 'POST', body: { preferences } }),
      invalidatesTags: ['Plan'],
    }),

    // AI
    analyzeMeal: builder.mutation({
      query: (text) => ({ url: '/ai/analyze-meal', method: 'POST', body: { text } }),
    }),
    chat: builder.mutation({
      query: (payload) => ({ url: '/ai/chat', method: 'POST', body: payload }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useGetUserStatsQuery,
  useGetWeeklyAnalyticsQuery,
  useGetFoodsQuery,
  useSearchFoodsQuery,
  useGetLogQuery,
  useAddLogEntryMutation,
  useDeleteLogEntryMutation,
  useUpdateWaterMutation,
  useGetHabitsQuery,
  useToggleHabitMutation,
  useGetPlanQuery,
  useGeneratePlanMutation,
  useAnalyzeMealMutation,
  useChatMutation,
} = apiSlice;
