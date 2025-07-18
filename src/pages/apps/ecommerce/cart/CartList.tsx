import { useState } from "react";
import {
  Card,
  Row,
  Col,
  Table,
  Typography,
  Divider,
  Image,
  Flex,
  InputNumber,
  Button,
  message,
} from "antd";

// Types
import type { ICart, ICartItem } from "types/api/products";

// Apis
import { removeCartProduct } from "@api/products";

// Utils
import { Status } from "@utils/constants";
import { convertUsdToInr } from "@utils/helper";
import messages from "@utils/messages";

interface ICartList {
  data: ICart;
}

const CartList = (props: ICartList) => {
  const { data } = props;

  const [quantities, setQuantities] = useState<Record<number, number>>(
    Object.fromEntries(data.products.map((p) => [p.id, p.quantity])),
  );

  const handleQuantityChange = (productId: number, value: number | null) => {
    if (value && value > 0) {
      setQuantities((prev) => ({ ...prev, [productId]: value }));
    }
  };

  const handleUpdate = (productId: number) => {
    console.log(
      "Update clicked for product:",
      productId,
      "new quantity:",
      quantities[productId],
    );
  };

  const handleRemove = async (productId: number) => {
    try {
      const response = await removeCartProduct(productId);
      if (response.status === Status.Success) {
        message.success(messages.api.success.deleted(messages.labels.product));
      } else {
        message.error(response.statusText);
      }
    } catch (error: any) {
      message.error(
        productId <= 50
          ? error.response.data.message
          : messages.validations.static.apiLimitation,
      );
    }
  };

  const getColumns = () => [
    {
      title: "Product",
      dataIndex: "title",
      key: "title",
      render: (text: string, record: ICartItem) => (
        <Flex align="center" gap="middle">
          <Image src={record.thumbnail} alt={text} className="Thumbnail" />
          <Typography.Paragraph className="ProductTitle">
            {text}
          </Typography.Paragraph>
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
      render: (_: number, record: ICartItem) => (
        <InputNumber
          min={1}
          value={quantities[record.id]}
          onChange={(value) => handleQuantityChange(record.id, value)}
          className="QuantityInput"
        />
      ),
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
            color="blue"
            variant="filled"
            onClick={() => handleUpdate(record.id)}
            size="small"
          >
            Update
          </Button>
          <Button
            color="red"
            variant="filled"
            onClick={() => handleRemove(record.id)}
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
            {data.totalProducts} &nbsp;|&nbsp;
            <Typography.Text strong>Total Quantity:</Typography.Text>{" "}
            {data.totalQuantity}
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
            {convertUsdToInr(data.total)} <br />
            <Typography.Text strong>Discounted Total:</Typography.Text>{" "}
            {convertUsdToInr(data.discountedTotal)}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default CartList;
