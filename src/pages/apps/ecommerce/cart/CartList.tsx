// import { useState } from "react";
import {
  Card,
  Row,
  Col,
  Table,
  Typography,
  Divider,
  Image,
  Flex,
  // InputNumber,
  Button,
} from "antd";

// Types
import type { ICart, ICartItem } from "types/api/products";

// Utils
import { convertUsdToInr, getPathWithId } from "@utils/helper";
import { Link } from "react-router-dom";
import { RoutePaths } from "@utils/routes";

export interface ICartList {
  data: ICart;
  handleCartRemoveItem: (productId: ICart["id"]) => void;
}

const CartList = (props: ICartList) => {
  const { data, handleCartRemoveItem } = props;

  // const [quantities, setQuantities] = useState<Record<number, number>>(
  //   Object.fromEntries(data.products.map((p) => [p.id, p.quantity])),
  // );

  // const handleQuantityChange = (productId: number, value: number | null) => {
  //   if (value && value > 0) {
  //     setQuantities((prev) => ({ ...prev, [productId]: value }));
  //   }
  // };

  // const handleUpdate = (productId: number) => {
  //   console.log(
  //     "Update clicked for product:",
  //     productId,
  //     "new quantity:",
  //     quantities[productId],
  //   );
  // };

  const getTotalQuantities = () => {
    return data.products.reduce(
      (sum, product) => sum + (product.quantity || 0),
      0,
    );
  };

  const getTotal = () => {
    return data.products.reduce(
      (sum, product) => sum + (product.total || 0),
      0,
    );
  };

  const getDiscountedTotal = () => {
    return data.products.reduce(
      (sum, product) => sum + (product.discountedTotal || 0),
      0,
    );
  };

  const getColumns = () => [
    {
      title: "Product",
      dataIndex: "title",
      key: "title",
      render: (text: string, record: ICartItem) => (
        <Flex align="center" gap="middle">
          <Image src={record.thumbnail} alt={text} className="Thumbnail" />
          <Link
            to={getPathWithId(RoutePaths.ECOMMERCE_PRODUCT, record.id)}
            className="ProductTitle"
          >
            {text}
          </Link>
        </Flex>
      ),
    },
    {
      title: "Unit Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => convertUsdToInr(price),
    },
    {
      title: "Qty",
      dataIndex: "quantity",
      key: "quantity",
      render: (quantity: number) => quantity,
      // render: (_: number, record: ICartItem) => (
      //   <InputNumber
      //     min={1}
      //     value={quantities[record.id]}
      //     onChange={(value) => handleQuantityChange(record.id, value)}
      //     className="QuantityInput"
      //   />
      // ),
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      render: (total: number) => convertUsdToInr(total),
    },
    {
      title: "Discount",
      dataIndex: "discountPercentage",
      key: "discountPercentage",
      render: (val: number) => `${val.toFixed(2)}%`,
    },
    {
      title: "After Discount",
      dataIndex: "discountedTotal",
      key: "discountedTotal",
      render: (val: number) => convertUsdToInr(val),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: ICartItem) => (
        <Flex gap="small">
          <Button
            color="red"
            variant="filled"
            onClick={() => handleCartRemoveItem(record.id)}
            size="small"
          >
            Remove
          </Button>
        </Flex>
      ),
    },
  ];

  return (
    <div className="ProductCartContainer">
      <Card key={data.id} className="CartCard">
        <Row justify="space-between" align="middle" className="CartHeader">
          <Col>
            <Typography.Title level={4}>Cart #{data.id}</Typography.Title>
            <Typography.Text type="secondary">
              User ID: {data.userId}
            </Typography.Text>
          </Col>
          <Col>
            <Typography.Text strong>Total Products:</Typography.Text>{" "}
            {data.products.length} &nbsp;|&nbsp;
            <Typography.Text strong>Total Quantity:</Typography.Text>{" "}
            {getTotalQuantities()}
          </Col>
        </Row>
        <Table
          dataSource={data.products}
          columns={getColumns()}
          rowKey="id"
          pagination={false}
          className="ProductTable"
        />
        <Divider />
        <Row justify="end" className="SummaryRow">
          <Col>
            <Typography.Text strong>Total:</Typography.Text>{" "}
            {convertUsdToInr(getTotal())} <br />
            <Typography.Text strong>Discounted Total:</Typography.Text>{" "}
            {convertUsdToInr(getDiscountedTotal())}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default CartList;
