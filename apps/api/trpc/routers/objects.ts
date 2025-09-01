import { publicProcedure, router } from '../init';
import { z } from 'zod';

const fetchFromMockApi = async (endpoint: string) => {
  try {
    const response = await fetch(`http://localhost:3001${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching from mock API:', error);
    throw new Error('Failed to fetch data from mock API');
  }
};

export const carsRouter = router({
  getAll: publicProcedure.query(async () => {
    const carsListing = await fetchFromMockApi('/api/cars-listing');
    return carsListing;
  }),

  getCategories: publicProcedure
    .output(
      z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          type: z.string(),
        }),
      ),
    )
    .query(async () => {
      return await fetchFromMockApi('/api/categories');
    }),

  getCarsByCategory: publicProcedure
    .input(
      z.object({
        category: z.string(),
      }),
    )
    .query(async ({ input }) => {
      const carsListing = await fetchFromMockApi('/api/cars-listing');

      if (input.category === 'all') {
        return carsListing;
      }

      return carsListing.filter((car: any) => car.category && car.category.includes(input.category));
    }),

  getSubItemForItem: publicProcedure
    .input(
      z.object({
        carId: z.number(),
      }),
    )
    .output(
      z.array(
        z.object({
          title: z.string(),
          sn: z.array(z.string()),
          res: z.number(),
          precision: z.number(),
          recall: z.number(),
          location: z.string(),
        }),
      ),
    )
    .query(async ({ input }) => {
      const carsListing = await fetchFromMockApi('/api/cars-listing');
      const car = carsListing.find((car: any) => car.id === input.carId);
      return car?.models ?? [];
    }),
});
