import { createContext } from "react";

const AppContext = createContext({
  cart: [],
  addToCart: () => {},
});

export default AppContext;
