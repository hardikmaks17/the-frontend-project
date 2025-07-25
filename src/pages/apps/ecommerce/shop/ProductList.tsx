import { Row, Col, Flex, Skeleton, Empty } from "antd";

// Types
import type { IProductItem } from "types/api/products";

// Utils
import { noDataFound } from "@utils/helper";

// Components
import ProductCard from "@components/cards/ProductCard";

interface IProductList {
  data?: IProductItem[];
  loading: boolean;
}

const ProductList = (props: IProductList) => {
  const { data, loading } = props;

  return (
    <Flex vertical>
      {loading ? (
        <Skeleton loading={loading} paragraph={{ rows: 1 }} active />
      ) : data && data.length > 0 ? (
        <Row gutter={[20, 20]}>
          {data?.map((product) => {
            return (
              <Col key={product.id} md={12} lg={8} xl={6} xxl={4}>
                <ProductCard {...product} />
              </Col>
            );
          })}
        </Row>
      ) : (
        <Empty description={noDataFound("Products")} />
      )}
    </Flex>
  );
};

export default ProductList;
