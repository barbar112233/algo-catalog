import { router } from '../init';
import { exampleRouter } from './example';
import { carsRouter } from './objects';

export const appRouter = router({
  example: exampleRouter,
  cars: carsRouter,
});

export type AppRouter = typeof appRouter;
