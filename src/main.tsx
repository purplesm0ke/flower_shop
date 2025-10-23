import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Routes, Route } from "react-router";
import FlowerCard from "./pages/FlowerCard/FlowerCard.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Favourite } from "./pages/Favorite/Favourite.tsx";

const queryClient = new QueryClient();

async function enableMocking() {
  if (process.env.NODE_ENV === "development") {
    const { worker } = await import("./mocks/browser");

    return worker.start();
  }
}

const rootElement = createRoot(document.getElementById("root"));

enableMocking().then(() => {
  rootElement.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<App />} />
            <Route path='products'>
              <Route path=':id' element={<FlowerCard />} />
            </Route>
          </Routes>

          <Routes>
            <Route path='/' element={<App />} />
            <Route path='favourite' element={<Favourite />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </StrictMode>
  );
});
