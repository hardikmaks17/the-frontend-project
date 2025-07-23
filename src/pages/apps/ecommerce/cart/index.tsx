import { useEffect, useState } from "react";
import { Empty, Flex, message, Skeleton } from "antd";

// Types
import type { ICart } from "types/api/products";

// Apis
import { getCartProductsByUser } from "@api/products";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import CartList from "./CartList";

const Index = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [data, setData] = useState<ICart>();
  const [loading, setLoading] = useState<boolean>(true);

  const USER_ID = 18;

  const fetchCartProducts = async () => {
    const response = await getCartProductsByUser(USER_ID);
    try {
      if (response.status === Status.Success) {
        setData(response.data);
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
    fetchCartProducts();
  }, [USER_ID]);

  return (
    <Flex vertical flex={1}>
      {contextHolder}
      {loading ? (
        <Skeleton loading={loading} paragraph={{ rows: 1 }} active />
      ) : data ? (
        <CartList data={data} />
      ) : (
        <Empty description={noDataFound(messages.labels.product)} />
      )}
    </Flex>
  );
};

export default Index;
