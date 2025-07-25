import { useEffect, useState } from "react";
import { Divider, Flex, message, Pagination, Typography } from "antd";
import Search from "antd/es/input/Search";

// Types
import type { PaginationProps, RadioProps } from "antd";
import type { IProductItem, IProductSortBy } from "types/api/products";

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
import messages from "@utils/messages";

// Components
import ProductList from "./ProductList";
import ProductFilterSidebar from "./ProductFilterSidebar";

const defaultPageSize = 30;

const Index = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [data, setData] = useState<IProductItem[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [total, setTotal] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(defaultPageSize);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortByWithOrder, setSortByWithOrder] = useState<IProductSortBy>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchProduct, setSearchProduct] = useState<string>("");

  const skip = (currentPage - 1) * pageSize;

  const handleApiResponse = (response: any) => {
    if (response.status === Status.Success) {
      setData(response.data.products);
      setTotal(response.data.total);
    } else {
      messageApi.error(response.statusText);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const { order, sortBy } = parseSortValue(sortByWithOrder);
      setLoading(true);
      try {
        let response;
        if (searchProduct) {
          response = await getSearchProduct({
            limit: pageSize,
            skip,
            order,
            sortBy,
            search: searchProduct,
          });
        } else if (selectedCategory) {
          response = await getProductsByCategory({
            category: selectedCategory,
            limit: pageSize,
            skip,
            order,
            sortBy,
          });
        } else {
          response = await getFilteredProducts({
            limit: pageSize,
            skip,
            order,
            sortBy,
          });
        }
        handleApiResponse(response);
      } catch (error: any) {
        messageApi.error(
          error?.response?.data?.message || messages.api.failure.default,
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [pageSize, skip, selectedCategory, sortByWithOrder, searchProduct]);

  const handleTableChange: PaginationProps["onChange"] = (page, size) => {
    if (size !== pageSize) {
      setPageSize(size);
      setCurrentPage(1);
    } else {
      setCurrentPage(page);
    }
  };

  const handleSortBy = (value: string) => {
    setSortByWithOrder(value);
    setCurrentPage(1);
  };

  const handleSelectedCategory: RadioProps["onChange"] = (event) => {
    setSelectedCategory(event.target.value);
    setCurrentPage(1);
    if (searchProduct) {
      setSearchProduct("");
    }
  };

  const handleSearchProduct = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setSelectedCategory("");
    setSearchProduct(trimmed);
    setCurrentPage(1);
  };

  const handleSearchReset = () => {
    setSearchProduct("");
    setCurrentPage(1);
  };

  return (
    <Flex vertical flex={1}>
      {contextHolder}
      <Flex justify="space-between" align="center">
        <Typography.Title>Product List</Typography.Title>
        <Search
          placeholder="Search product"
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
            showSizeChanger
            current={currentPage}
            total={total}
            pageSize={pageSize}
            pageSizeOptions={tablePageSizeOptions}
            onChange={handleTableChange}
            onShowSizeChange={handleTableChange}
            showTotal={() =>
              tableShowTotal(total, [skip + 1, skip + (data?.length ?? 0)])
            }
          />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Index;
