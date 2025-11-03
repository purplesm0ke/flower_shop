import { productHandler } from "./products/productHandler.ts";
import { favouriteHandler } from "./favourite/favouriteHandler.ts";

export const handlers = [...productHandler, ...favouriteHandler];
