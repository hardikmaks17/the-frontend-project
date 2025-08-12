import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { Provider } from "react-redux";

// Utils
import customTheme from "@utils/theme";
import { AppRoutes } from "@routes/AppRoutes";
import { routes } from "@routes/config";
import { store } from "./store";

// Assets
import "@assets/scss/main.scss";

const App = () => (
  <BrowserRouter>
    <Provider store={store}>
      <ConfigProvider theme={customTheme}>
        <AppRoutes routes={routes} />
      </ConfigProvider>
    </Provider>
  </BrowserRouter>
);

export default App;
