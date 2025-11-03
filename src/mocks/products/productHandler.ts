import { http, HttpResponse } from "msw";
import { database } from "../database.ts";

export const productHandler = [
  http.get("/products/preview", async () => {
    return HttpResponse.json(database as Record<string, unknown>[]);
  }),
  http.get<{ id: string }>("/products/:id", ({ params }) => {
    const { id } = params;

    // const product = products.map((product) => product.products.find((elem) => elem.id === id));
    let product;
    for (let category of database) {
      let temp = category.products.find((elem) => elem.id === id);
      if (temp) {
        product = temp;
        break;
      }
    }

    if (!product) {
      return new HttpResponse("Товар не найден.", {
        status: 404,
        headers: {
          "Content-Type": "text/plain",
        },
      });
    }

    return HttpResponse.json(product as Record<string, unknown>[]);
  }),
];
