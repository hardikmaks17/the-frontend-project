import { Card, Flex, Rate, Tag, Typography } from "antd";

// Types
import type { IProductItem } from "types/api/products";

// Utils
import {
  convertUsdToInr,
  formatInr,
  getOriginalPriceInInr,
} from "@utils/helper";
import { toTitleCase } from "@utils/string";
import { useNavigate } from "react-router-dom";
import { RoutePaths } from "@utils/routes";

const ProductCard = (props: IProductItem) => {
  const {
    id,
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

  const navigate = useNavigate();

  const handleProductDetail = () => {
    const path = RoutePaths.ECOMMERCE_PRODUCT.replace(":id", String(id));
    navigate(path);
  };

  return (
    <Card
      hoverable
      size="small"
      className="Component_ProductCard"
      cover={<img alt={`Product Image - ${sku}`} src={thumbnail} />}
      onClick={handleProductDetail}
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
          <Flex justify="space-between" align="center" gap="small" wrap>
            <Tag color="blue">{toTitleCase(category)}</Tag>
            <Rate defaultValue={rating} allowHalf disabled />
          </Flex>
          <Flex gap="small" align="flex-end" wrap>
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
