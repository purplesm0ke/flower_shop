import products from "./products";

export let database = products;

export const addToFavourite = (id: string) => {
  database = database.map((category) => ({
    ...category,
    products: category.products.map((product) =>
      product.id === id ? { ...product, isFavourite: true } : product
    ),
  }));
};

export const getFavourites = () => {
  let arr = [];
  // Все избраныне товары
  for (let category of database) {
    category.products.forEach((product) => {
      if (product?.isFavourite) {
        arr.push(product);
      }
    });
  }
  console.log(arr);
  return arr;
};

export const deleteFavourites = (id: string) => {
  // Удалить избранный товар по id
  database = database.map((category) => ({
    ...category,
    products: category.products.map((product) =>
      product.id === id ? { ...product, isFavourite: false } : product
    ),
  }));
};
