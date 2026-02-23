import { BrowserRouter, Route, Routes } from "react-router";
import { routes } from "./routes";
import { Products } from "./pages/Products";



const App = () => {
  return(
    <BrowserRouter>
     <Routes>
      <Route element={<Products/>} path={routes.products} />
     </Routes>
    </BrowserRouter>
  )
}

export default App;