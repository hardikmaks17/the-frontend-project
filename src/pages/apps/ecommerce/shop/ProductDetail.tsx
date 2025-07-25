import { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Tag,
  Rate,
  List,
  Descriptions,
  Image,
  Badge,
  message,
  Divider,
  Flex,
  Typography,
  Button,
  InputNumber,
} from "antd";
import { useParams } from "react-router-dom";

// Types
import type { DescriptionsProps } from "antd";
import type {
  ICartItem,
  IProductAddCart,
  IProductItem,
} from "types/api/products";

// Apis
import { addNewProductToCard, getSingleProduct } from "@api/products";

// Utils
import { Status } from "@utils/constants";
import { toTitleCase } from "@utils/string";
import { convertUsdToInr } from "@utils/helper";
import messages from "@utils/messages";

const staticProduct: IProductItem = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  description:
    "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
  category: "beauty",
  price: 9.99,
  discountPercentage: 7.17,
  rating: 4.94,
  stock: 5,
  tags: ["beauty", "mascara"],
  brand: "Essence",
  sku: "RCH45Q1A",
  weight: 2,
  dimensions: {
    width: 23.17,
    height: 14.43,
    depth: 28.01,
  },
  warrantyInformation: "1 month warranty",
  shippingInformation: "Ships in 1 month",
  availabilityStatus: "Low Stock",
  reviews: [
    {
      rating: 2,
      comment: "Very unhappy with my purchase!",
      date: "2024-05-23T08:56:21.618Z",
      reviewerName: "John Doe",
      reviewerEmail: "john.doe@x.dummyjson.com",
    },
    {
      rating: 2,
      comment: "Not as described!",
      date: "2024-05-23T08:56:21.618Z",
      reviewerName: "Nolan Gonzalez",
      reviewerEmail: "nolan.gonzalez@x.dummyjson.com",
    },
    {
      rating: 5,
      comment: "Very satisfied!",
      date: "2024-05-23T08:56:21.618Z",
      reviewerName: "Scarlett Wright",
      reviewerEmail: "scarlett.wright@x.dummyjson.com",
    },
  ],
  returnPolicy: "30 days return policy",
  minimumOrderQuantity: 24,
  meta: {
    createdAt: "2024-05-23T08:56:21.618Z",
    updatedAt: "2024-05-23T08:56:21.618Z",
    barcode: "9164035109868",
    qrCode: "...",
  },
  thumbnail: "...",
  images: ["...", "...", "..."],
};

const ProductDetail = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const params = useParams();

  const [data, setData] = useState<IProductItem>(staticProduct);
  const [cartProduct, setCartProduct] = useState<IProductAddCart>();
  const [quantity, setQuantity] = useState<number>(1);
  const [sessionCart, setSessionCart] = useState<ICartItem[]>([]);

  const USER_ID = 1;

  const discountPrice = (
    data.price -
    (data.price * data.discountPercentage) / 100
  ).toFixed(2);

  const availabilityColor =
    data.availabilityStatus === "Low Stock" ? "red" : "green";

  const descriptions: DescriptionsProps["items"] = [
    { key: "brand", label: "Brand", children: data.brand },
    { key: "sku", label: "SKU", children: data.sku },
    {
      key: "category",
      label: "Category",
      children: toTitleCase(data.category),
    },
    {
      key: "price",
      label: "Price",
      children: `${convertUsdToInr(Number(discountPrice))} (Discount: ${data.discountPercentage}%)`,
    },
    {
      key: "rating",
      label: "Rating",
      children: <Rate disabled defaultValue={data.rating} />,
    },
    { key: "stock", label: "Stock", children: data.stock },
    { key: "weight", label: "Weight", children: `${data.weight}g` },
    {
      key: "dimensions",
      label: "Dimensions",
      children: `${data.dimensions.width} x ${data.dimensions.height} x ${data.dimensions.depth} mm`,
    },
    { key: "warranty", label: "Warranty", children: data.warrantyInformation },
    {
      key: "shipping",
      label: "Shipping Info",
      children: data.shippingInformation,
    },
    {
      key: "returnPolicy",
      label: "Return Policy",
      children: data.returnPolicy,
    },
    {
      key: "minOrderQty",
      label: "Minimum Order Quantity",
      children: data.minimumOrderQuantity,
    },
    { key: "barcode", label: "Barcode", children: data.meta.barcode },
    {
      key: "createdAt",
      label: "Created At",
      children: new Date(data.meta.createdAt).toLocaleDateString(),
    },
    {
      key: "updatedAt",
      label: "Updated At",
      children: new Date(data.meta.updatedAt).toLocaleDateString(),
    },
  ];

  const fetchSingleProduct = async () => {
    try {
      const response = await getSingleProduct(params.id ?? "");
      if (response.status === Status.Success) {
        setData(response.data);
      } else {
        messageApi.error({
          content: response.statusText,
        });
      }
    } catch (error: any) {
      messageApi.error(error);
    }
  };

  const handleAddToCart = async () => {
    if (cartProduct) {
      try {
        const response = await addNewProductToCard(cartProduct);
        if (response.status === Status.SuccessPost) {
          updateSessionCart(cartProduct.products[0]);
          messageApi.success(
            messages.api.success.addedCart(messages.labels.product),
          );
        } else {
          messageApi.error(response.statusText);
        }
      } catch (error: any) {
        messageApi.error(error.response.data.message);
      }
    }
  };

  const handleQtyChange = (val: number | null) => {
    setQuantity(Math.max(1, val ?? 1));
  };

  const updateSessionCart = (product: IProductItem) => {
    const quantityProduct = product.quantity ?? 1;
    const totalProduct = product.price * quantityProduct;
    const discountedTotalProduct =
      totalProduct * (1 - product.discountPercentage / 100);
    const updatedProduct: ICartItem = {
      ...product,
      quantity: quantityProduct,
      total: totalProduct,
      discountedTotal: Number(discountedTotalProduct.toFixed(2)),
    };

    if (sessionCart.length > 0) {
      setSessionCart((prevItems) => {
        const index = prevItems.findIndex(
          (item) => item.id === updatedProduct.id,
        );
        if (index !== -1) {
          return prevItems.map((item, i) =>
            i === index ? { ...item, ...updatedProduct } : item,
          );
        } else {
          return [...prevItems, updatedProduct];
        }
      });
    } else {
      setSessionCart([updatedProduct]);
    }
  };

  useEffect(() => {
    const productWithQuantity = { ...data, quantity };
    setCartProduct({
      userId: USER_ID,
      products: [productWithQuantity],
    });
  }, [quantity, data]);

  useEffect(() => {
    const isCartAvailable = window.sessionStorage.getItem("cart");
    if (isCartAvailable) {
      const cartItems: ICartItem[] = JSON.parse(isCartAvailable);
      setSessionCart(cartItems);
      const currentProductInCart = cartItems.find(
        (item) => item.id === data.id,
      );
      if (currentProductInCart && currentProductInCart.quantity) {
        setQuantity(currentProductInCart.quantity);
      }
    }
  }, [data.id]);

  useEffect(() => {
    if (sessionCart.length > 0) {
      window.sessionStorage.setItem("cart", JSON.stringify(sessionCart));
    }
  }, [sessionCart]);

  useEffect(() => {
    fetchSingleProduct();
  }, []);

  return (
    <div className="ProductDetailContainer">
      {contextHolder}
      <Card title={data.title} className="ProductCard">
        <Row gutter={[16, 16]} align="top">
          <Col xs={24} md={12} className="ImageWrapper">
            <Image.PreviewGroup>
              <Image
                src={data.thumbnail}
                alt={data.title}
                className="MainImage"
              />
              <Row gutter={8} className="ImageGallery">
                {data.images.map((img, index) => (
                  <Col span={6} key={index}>
                    <Image src={img} alt={`${data.title}-${index}`} />
                  </Col>
                ))}
              </Row>
            </Image.PreviewGroup>
          </Col>

          <Col xs={24} md={12}>
            <Typography className="Description">{data.description}</Typography>

            <Flex className="TagList">
              {data.tags.map((tag) => (
                <Tag key={tag}>{toTitleCase(tag)}</Tag>
              ))}
            </Flex>

            <Badge
              color={availabilityColor}
              text={data.availabilityStatus}
              className="AvailabilityBadge"
            />

            <Flex gap="small" align="center">
              <Typography.Text strong>Quantity:</Typography.Text>
              <InputNumber
                min={1}
                value={quantity}
                onChange={handleQtyChange}
              />
              <Button variant="solid" color="green" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </Flex>

            <Descriptions
              title="Product Details"
              items={descriptions}
              column={1}
              bordered
              size="small"
              className="Descriptions"
            />
          </Col>
        </Row>

        <div className="ReviewsSection">
          <Divider />
          <h3>Reviews</h3>
          <List
            dataSource={data.reviews}
            renderItem={(review) => (
              <List.Item key={review.reviewerEmail}>
                <List.Item.Meta
                  title={
                    <>
                      <Rate disabled defaultValue={review.rating} />
                      <span className="ReviewerName">
                        {" "}
                        {review.reviewerName}
                      </span>
                    </>
                  }
                  description={review.comment}
                />
                <div className="ReviewDate">
                  {new Date(review.date).toLocaleDateString()}
                </div>
              </List.Item>
            )}
          />
        </div>
      </Card>
    </div>
  );
};

export default ProductDetail;
