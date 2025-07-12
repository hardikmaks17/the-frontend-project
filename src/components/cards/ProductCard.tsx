import { Card, Flex, Rate, Tag, Typography } from "antd";

// Types
import type { IProductItem } from "types/api/products";

// Assets
import {
  EditOutlined,
  EllipsisOutlined,
  SettingOutlined,
} from "@ant-design/icons";

// Utils
import {
  convertUsdToInr,
  formatInr,
  getOriginalPriceInInr,
} from "@utils/helper";
import { toTitleCase } from "@utils/string";

const ProductCard = (props: IProductItem) => {
  const {
    sku,
    title,
    description,
    thumbnail,
    category,
    price,
    discountPercentage,
    rating,
    shippingInformation,
  } = props;

  const actions: React.ReactNode[] = [
    <EditOutlined key="edit" />,
    <SettingOutlined key="setting" />,
    <EllipsisOutlined key="ellipsis" />,
  ];

  return (
    <Card
      hoverable
      size="small"
      className="Component_ProductCard"
      actions={actions}
      cover={<img alt={`Product Image - ${sku}`} src={thumbnail} />}
    >
      <Flex gap="middle" vertical>
        <Card.Meta
          title={title}
          description={
            <Typography.Paragraph ellipsis={{ rows: 3 }}>
              {description}
            </Typography.Paragraph>
          }
        />
        <Flex gap="small" vertical>
          <Flex justify="space-between" align="center">
            <Tag color="blue">{toTitleCase(category)}</Tag>
            <Rate defaultValue={rating} allowHalf disabled />
          </Flex>
          <Flex gap="small" align="flex-end" wrap="wrap">
            <Typography.Title level={4}>
              {formatInr(convertUsdToInr(price))}
            </Typography.Title>
            <Flex>
              <Typography.Text>M.R.P:</Typography.Text>
              <Typography.Text delete>
                {formatInr(getOriginalPriceInInr(price, discountPercentage))}
              </Typography.Text>
            </Flex>
            <Typography.Text>
              ({Math.ceil(discountPercentage)}% off)
            </Typography.Text>
          </Flex>
          <Typography.Paragraph italic>
            {shippingInformation}
          </Typography.Paragraph>
        </Flex>
      </Flex>
    </Card>
  );
};

export default ProductCard;
