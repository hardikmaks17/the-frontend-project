import { Flex } from "antd";
import { Link } from "react-router-dom";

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
  return (
    <Flex gap="small" vertical style={{ paddingBlock: 12, paddingInline: 16 }}>
      <ComingSoon page="Landing Page" />
      <Flex gap="small">
        {apps.map((app) => {
          return (
            !app.hidden && (
              <Link key={app.route} to={app.route}>
                {app.title}
              </Link>
            )
          );
        })}
      </Flex>
    </Flex>
  );
};

export default LandingPage;
