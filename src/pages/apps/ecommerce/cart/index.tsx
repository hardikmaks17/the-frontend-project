import { useEffect, useState } from "react";
import {
  Empty,
  Flex,
  // message,
  Skeleton,
} from "antd";

// Types
import type { ICart } from "types/api/products";

// Apis
// import { getCartProductsByUser } from "@api/products";
// import { removeCartProduct } from "@api/products";

// Utils
// import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import CartList, { type ICartList } from "./CartList";

const Index = () => {
  // const [messageApi, contextHolder] = message.useMessage();
  const [data, setData] = useState<ICart>();
  const [loading, setLoading] = useState<boolean>(true);
  const [sessionCart, setSessionCart] = useState(
    window.sessionStorage.getItem("cart"),
  );

  // @Note:: Fetch cart using dummyjson.com api
  // const USER_ID = 18;
  // const fetchCartProducts = async () => {
  //   const response = await getCartProductsByUser(USER_ID);
  //   try {
  //     if (response.status === Status.Success) {
  //       setData(response.data);
  //     } else {
  //       messageApi.error(response.statusText);
  //     }
  //   } catch (error: any) {
  //     messageApi.error({
  //       content: error.response.data.message,
  //     });
  //   }
  //   setLoading(false);
  // };
  // useEffect(() => {
  //   fetchCartProducts();
  // }, [USER_ID]);

  const getSessionCart = () => {
    if (sessionCart) {
      const sessionData = {
        id: 1,
        userId: 1,
        products: JSON.parse(sessionCart),
      };
      setData(sessionData);
    }
    setLoading(false);
  };

  const handleCartRemoveItem: ICartList["handleCartRemoveItem"] = async (
    productId,
  ) => {
    // // @Note:: api delete demo
    // try {
    //   const response = await removeCartProduct(productId);
    //   if (response.status === Status.Success) {
    //     messageApi.success(
    //       messages.api.success.deleted(messages.labels.product),
    //     );
    //   } else {
    //     messageApi.error(response.statusText);
    //   }
    // } catch (error: any) {
    //   messageApi.error(
    //     productId <= 50
    //       ? error.response.data.message
    //       : messages.validations.static.apiLimitation,
    //   );
    // }
    if (sessionCart) {
      const currentCart: ICart["products"] = JSON.parse(sessionCart);
      const cartWithRemovedProduct = currentCart.filter(
        (product) => product.id !== productId,
      );
      setSessionCart(JSON.stringify(cartWithRemovedProduct));
      window.sessionStorage.setItem(
        "cart",
        JSON.stringify(cartWithRemovedProduct),
      );
    }
  };

  useEffect(() => {
    getSessionCart();
  }, [sessionCart]);

  return (
    <Flex vertical flex={1}>
      {/* {contextHolder} */}
      {loading ? (
        <Skeleton loading={loading} paragraph={{ rows: 1 }} active />
      ) : data ? (
        <CartList data={data} handleCartRemoveItem={handleCartRemoveItem} />
      ) : (
        <Empty description={noDataFound(messages.labels.product)} />
      )}
    </Flex>
  );
};

export default Index;
