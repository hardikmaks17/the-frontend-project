import { BrowserRouter } from "react-router-dom";

// Utils
import { AppRoutes } from "@routes/AppRoutes";
import { routes } from "@routes/config";

// Assets
import "@assets/main.scss";

const App = () => (
  <BrowserRouter>
    <AppRoutes routes={routes} />
  </BrowserRouter>
);

export default App;
