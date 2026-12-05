/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Type definitions shared across the IMR movies portal. It takes
 * no inputs and runs no logic. It defines Movie, the shape of a row in the
 * movies table, and MovieInput, the same shape without the id, which is what
 * the add and edit form produces. The output is two exported TypeScript types
 * used by the page and components.
 */
export type Movie = {
  id: number;
  title: string;
  actors: string[];
  release_year: number;
};

export type MovieInput = Omit<Movie, "id">; // what the form produces