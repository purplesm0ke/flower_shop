import { http, HttpResponse } from "msw";
import { addToFavourite, database, deleteFavourites, getFavourites } from "../database.ts";

export const favouriteHandler = [
  http.post("/favourite", async ({ request }) => {
    const body = await request.clone().json();

    const id = body?.id;

    if (!id) {
      return;
    }

    console.log("database", database);

    addToFavourite(id);

    return HttpResponse.json(getFavourites());
  }),
  http.get("/favourite", async () => {
    const favourites = getFavourites();

    console.log(favourites);

    return HttpResponse.json(favourites);
  }),

  http.delete<{ id: string }>("/favourite/:id", ({ params }) => {
    const { id } = params;

    if (!id) {
      return new HttpResponse("Товар не найден.", {
        status: 404,
        headers: {
          "Content-Type": "text/plain",
        },
      });
    }
    deleteFavourites(id);

    return HttpResponse.json({});
  }),
];
