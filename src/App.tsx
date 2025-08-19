import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

// Utils
import customTheme from "@utils/theme";
import { AppRoutes } from "@routes/AppRoutes";
import { routes } from "@routes/config";
import { store, persistor } from "./store";

// Assets
import "@assets/scss/main.scss";

const App = () => (
  <BrowserRouter>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ConfigProvider theme={customTheme}>
          <AppRoutes routes={routes} />
        </ConfigProvider>
      </PersistGate>
    </Provider>
  </BrowserRouter>
);

export default App;
