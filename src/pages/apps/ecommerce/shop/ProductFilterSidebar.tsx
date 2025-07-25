import { useEffect, useState } from "react";
import { Select, Divider, message, Radio } from "antd";

// Types
import type { RadioProps } from "antd";
import type { ICategoryList } from "types/api/products";

// Apis
import { getProductCategoryList } from "@api/products";
import { Status } from "@utils/constants";
import { toTitleCase } from "@utils/string";

const sortOptions = [
  { label: "Select", value: "" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: Low to High", value: "rating-asc" },
  { label: "Rating: High to Low", value: "rating-desc" },
];

interface IProductFilterSidebar {
  sortBy?: string;
  handleSortBy: (value: string) => void;
  selectedCategory: RadioProps["value"];
  handleSelectedCategory: RadioProps["onChange"];
}

const ProductFilterSidebar = (props: IProductFilterSidebar) => {
  const { sortBy, handleSortBy, selectedCategory, handleSelectedCategory } =
    props;
  const [messageApi, contextHolder] = message.useMessage();
  const [categoryList, setCategoryList] = useState<RadioProps["value"][]>([{}]);

  const getFormattedCategoryList = (list: ICategoryList) => {
    const formattedCategory = list.map((item) => {
      return {
        value: item,
        label: toTitleCase(item),
      };
    });
    return formattedCategory;
  };

  const fetchCategoryList = async () => {
    try {
      const response = await getProductCategoryList();
      if (response.status === Status.Success) {
        const formattedCategoryList = getFormattedCategoryList(response.data);
        setCategoryList(formattedCategoryList);
      } else {
        messageApi.error(response.statusText);
      }
    } catch (error: any) {
      messageApi.error(error);
    }
  };

  useEffect(() => {
    fetchCategoryList();
  }, []);

  return (
    <div className="ProductFilterSidebar-Parent">
      {contextHolder}
      <div className="ProductFilterSidebar">
        <Divider orientation="center">Sort By</Divider>
        <Select value={sortBy} onChange={(value) => handleSortBy(value)}>
          {sortOptions.map((opt) => (
            <Select.Option key={opt.value} value={opt.value}>
              {opt.label}
            </Select.Option>
          ))}
        </Select>

        <Divider orientation="center">Category</Divider>
        <Radio.Group
          value={selectedCategory}
          onChange={handleSelectedCategory}
          options={categoryList}
        />
      </div>
    </div>
  );
};

export default ProductFilterSidebar;
