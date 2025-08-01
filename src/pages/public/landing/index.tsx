import { Button, Flex } from "antd";

// Utils
import { RoutePaths, RouteTitles } from "@utils/routes";

// Components
import ComingSoon from "@components/utils/ComingSoon";

interface MenuItem {
  title: RouteTitles;
  route: RoutePaths;
}

const apps: MenuItem[] = [
  {
    title: RouteTitles.LOGIN,
    route: RoutePaths.LOGIN,
  },
  {
    title: RouteTitles.DASHBOARD,
    route: RoutePaths.DASHBOARD,
  },
  {
    title: RouteTitles.ECOMMERCE,
    route: RoutePaths.ECOMMERCE,
  },
];

const LandingPage = () => {
  return (
    <Flex gap="small" vertical>
      <ComingSoon page="Landing Page" />
      <Flex gap="small">
        {apps.map((app) => {
          return (
            <Button key={app.route} href={app.route}>
              {app.title}
            </Button>
          );
        })}
      </Flex>
    </Flex>
  );
};

export default LandingPage;
