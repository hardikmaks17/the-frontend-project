import { useEffect, useState } from "react";
import { Divider, Flex, message, Pagination, Typography } from "antd";

// Types
import type { PaginationProps, RadioProps } from "antd";
import type { IProductItem, IProductSortBy } from "types/api/products";

// Assets
import "@assets/scss/ecommerce.scss";

// Apis
import {
  getFilteredProducts,
  getProductsByCategory,
  getSearchProduct,
} from "@api/products";

// Utils
import { Status } from "@utils/constants";
import { tablePageSizeOptions, tableShowTotal } from "@utils/table";
import { parseSortValue } from "@utils/helper";

// Components
import ProductList from "./ProductList";
import ProductFilterSidebar from "./ProductFilterSidebar";
import Search from "antd/es/input/Search";

const tableDefaultPageSize = 30;

const Index = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [data, setData] = useState<IProductItem[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [total, setTotal] = useState<number>(0);
  const [limit, setLimit] = useState<number>(tableDefaultPageSize);
  const [skip, setSkip] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(tableDefaultPageSize);
  const [sortByWithOrder, setSortByWithOrder] = useState<IProductSortBy>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchProduct, setSearchProduct] = useState<string>("");

  const fetchAllProducts = async () => {
    const { order, sortBy } = parseSortValue(sortByWithOrder);
    const response = await getFilteredProducts({
      limit,
      skip,
      order: order,
      sortBy: sortBy,
    });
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

  const fetchProductsByCategory = async () => {
    const { order, sortBy } = parseSortValue(sortByWithOrder);
    const response = await getProductsByCategory({
      category: selectedCategory,
      limit,
      skip,
      order,
      sortBy,
    });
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

  const handleSortBy = (value: string) => {
    setSortByWithOrder(value);
  };

  const handleSelectedCategory: RadioProps["onChange"] = (event) => {
    setSelectedCategory(event.target.value);
  };

  const fetchSearchProduct = async () => {
    setLimit(tableDefaultPageSize);
    const { order, sortBy } = parseSortValue(sortByWithOrder);
    try {
      const response = await getSearchProduct({
        limit,
        skip,
        order: order,
        sortBy: sortBy,
        search: searchProduct,
      });
      if (response.status === Status.Success) {
        setData(response.data.products);
        setTotal(response.data.total);
        setLimit(response.data.limit);
        setSkip(response.data.skip);
      } else {
        message.error(response.statusText);
      }
    } catch (error: any) {
      message.error(error.response.data.message);
    }
  };

  const handleSearchProduct = (value: string) => {
    setSearchProduct(value);
  };

  const handleSearchReset = () => {
    setSearchProduct("");
    setLimit(tableDefaultPageSize);
    setSkip(0);
  };

  useEffect(() => {
    if (!searchProduct) {
      if (selectedCategory) {
        fetchProductsByCategory();
      } else {
        fetchAllProducts();
      }
    }
  }, [limit, skip, selectedCategory, sortByWithOrder]);

  useEffect(() => {
    fetchSearchProduct();
  }, [searchProduct]);

  return (
    <Flex vertical flex={1}>
      {contextHolder}
      <Flex justify="space-between" align="center">
        <Typography.Title>Product List</Typography.Title>
        <Search
          placeholder="Search product"
          // value={searchProduct}
          // onChange={(e) => {
          //   setSearchProduct(e.target.value);
          // }}
          onSearch={handleSearchProduct}
          onClear={handleSearchReset}
          style={{ maxWidth: 300 }}
          allowClear
        />
      </Flex>
      <Divider />
      <Flex gap="large">
        <ProductFilterSidebar
          sortBy={sortByWithOrder}
          handleSortBy={handleSortBy}
          selectedCategory={selectedCategory}
          handleSelectedCategory={handleSelectedCategory}
        />
        <Flex vertical flex={1}>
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
