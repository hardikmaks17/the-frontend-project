import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";

// Utils
import customTheme from "@utils/theme";
import { AppRoutes } from "@routes/AppRoutes";
import { routes } from "@routes/config";

// Assets
import "@assets/scss/main.scss";

const App = () => (
  <BrowserRouter>
    <ConfigProvider theme={customTheme}>
      <AppRoutes routes={routes} />
    </ConfigProvider>
  </BrowserRouter>
);

export default App;
