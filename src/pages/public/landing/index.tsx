import { Button, Flex } from "antd";
import { useNavigate } from "react-router-dom";

// Hooks
import { useAuth } from "@hooks/useAuth";

// Utils
import { RoutePaths, RouteTitles } from "@utils/routes";

// Components
import ComingSoon from "@components/utils/ComingSoon";

interface MenuItem {
  title: RouteTitles;
  route: RoutePaths;
  hidden: boolean;
}

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const apps: MenuItem[] = [
    {
      title: RouteTitles.LOGIN,
      route: RoutePaths.LOGIN,
      hidden: isAuthenticated,
    },
    {
      title: RouteTitles.DASHBOARD,
      route: RoutePaths.DASHBOARD,
      hidden: !isAuthenticated,
    },
    {
      title: RouteTitles.ECOMMERCE,
      route: RoutePaths.ECOMMERCE,
      hidden: !isAuthenticated,
    },
  ];

  const handleButtonClick = (path: RoutePaths) => {
    navigate(path);
  };

  return (
    <Flex gap="small" vertical style={{ paddingBlock: 12, paddingInline: 16 }}>
      <ComingSoon page="Landing Page" />
      <Flex gap="small">
        {apps.map((app) => {
          return (
            !app.hidden && (
              <Button
                key={app.route}
                onClick={() => handleButtonClick(app.route)}
              >
                {app.title}
              </Button>
            )
          );
        })}
      </Flex>
    </Flex>
  );
};

export default LandingPage;
