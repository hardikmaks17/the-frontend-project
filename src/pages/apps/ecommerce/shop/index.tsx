import { useEffect, useState } from "react";
import { Divider, Flex, message, Pagination, Typography } from "antd";

// Types
import type { PaginationProps } from "antd";
import type { IProductItem } from "types/api/products";

// Assets
import "@assets/scss/ecommerce.scss";

// Apis
import { getPaginatedProducts } from "@api/products";

// Utils
import { Status } from "@utils/constants";
import { tablePageSizeOptions, tableShowTotal } from "@utils/table";

const tableDefaultPageSize = 30;

// Components
import ProductList from "./ProductList";
import ProductFilterSidebar from "./ProductFilterSidebar";

const Index = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [data, setData] = useState<IProductItem[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [total, setTotal] = useState<number>(0);
  const [limit, setLimit] = useState<number>(tableDefaultPageSize);
  const [skip, setSkip] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(tableDefaultPageSize);

  const fetchAllProducts = async () => {
    const response = await getPaginatedProducts(limit, skip);
    try {
      if (response.status === Status.Success) {
        setData(response.data.products);
        setTotal(response.data.total);
        setLimit(response.data.limit);
        setSkip(response.data.skip);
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

  const handleTableOnChange: PaginationProps["onChange"] = (page, pageSize) => {
    setLimit(pageSize);
    setSkip(pageSize * (page - 1));
  };

  const handleTableOnShowSizeChange: PaginationProps["onShowSizeChange"] = (
    _current,
    size,
  ) => {
    setPageSize(size);
    setLimit(size);
  };

  useEffect(() => {
    fetchAllProducts();
  }, [limit, skip]);

  return (
    <Flex vertical>
      {contextHolder}
      <Typography.Title>Product List</Typography.Title>
      <Divider />
      <Flex gap="large">
        <ProductFilterSidebar />
        <Flex vertical>
          <ProductList data={data} loading={loading} />
          <Divider />
          <Pagination
            total={total}
            pageSize={pageSize}
            defaultPageSize={tableDefaultPageSize}
            pageSizeOptions={tablePageSizeOptions}
            showSizeChanger={true}
            onChange={handleTableOnChange}
            onShowSizeChange={handleTableOnShowSizeChange}
            showTotal={() => tableShowTotal(total, [skip + 1, skip + limit])}
          />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Index;
