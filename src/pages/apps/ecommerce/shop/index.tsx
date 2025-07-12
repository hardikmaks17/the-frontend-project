import { useEffect, useState } from "react";
import { Divider, Flex, message, Typography } from "antd";

// Types
import type { IProductItem } from "types/api/products";

// Assets
import "@assets/scss/ecommerce.scss";

// Apis
import { getAllProducts } from "@api/products";

// Utils
import { Status } from "@utils/constants";

// Components
import ProductList from "./ProductList";

const Index = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [data, setData] = useState<IProductItem[]>();
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAllProducts = async () => {
    const response = await getAllProducts();
    try {
      if (response.status === Status.Success) {
        setData(response.data.products);
      } else {
        messageApi.error(response.statusText);
      }
    } catch (error: any) {
      messageApi.error({
        content: error.response.data.message,
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);
  return (
    <Flex vertical>
      {contextHolder}
      <Typography.Title>Product List</Typography.Title>
      <Divider />
      <ProductList data={data} loading={loading} />
    </Flex>
  );
};

export default Index;
