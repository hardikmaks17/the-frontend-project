import { useEffect, useState } from "react";
import {
  Checkbox,
  InputNumber,
  Select,
  Rate,
  Divider,
  Slider,
  message,
} from "antd";

// Types
import type CheckboxValueType from "antd/es/checkbox/Group";
import type { ICategoryList } from "types/api/products";

// Apis
import { getProductCategoryList } from "@api/products";
import { Status } from "@utils/constants";
import { toTitleCase } from "@utils/string";

type ICheckboxValueType = typeof CheckboxValueType;

const brands = ["Essence", "Maybelline", "L'Oréal", "CoverGirl"];
const availabilityOptions = ["In Stock", "Low Stock", "Out of Stock"];
const discountOptions = ["Min 10%", "Min 20%", "Min 50%"];
const deliveryOptions = [
  "Ships in 1 day",
  "Ships in 3 days",
  "Ships in 7 days",
  "Ships in 1 month",
];
const sortOptions = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Rating: High to Low", value: "rating_desc" },
  { label: "Newest", value: "newest" },
];

const ProductFilterSidebar = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [categoryList, setCategoryList] = useState<ICategoryList>([]);
  const [selectedCategories, setSelectedCategories] = useState<
    ICheckboxValueType[]
  >([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 100]);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedDiscounts, setSelectedDiscounts] = useState<
    ICheckboxValueType[]
  >([]);
  const [availabilityStatus, setAvailabilityStatus] = useState<
    ICheckboxValueType[]
  >([]);
  const [selectedDeliveryTimes, setSelectedDeliveryTimes] = useState<
    ICheckboxValueType[]
  >([]);
  const [sortBy, setSortBy] = useState<string>("price_asc");

  const onPriceChange = (value: number[]) => {
    setPriceRange(value);
  };

  const fetchCategoryList = async () => {
    try {
      const response = await getProductCategoryList();
      if (response.status === Status.Success) {
        setCategoryList(response.data);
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
        <Select value={sortBy} onChange={setSortBy} style={{ width: "100%" }}>
          {sortOptions.map((opt) => (
            <Select.Option key={opt.value} value={opt.value}>
              {opt.label}
            </Select.Option>
          ))}
        </Select>

        <Divider orientation="center">Category</Divider>
        <Checkbox.Group
          value={selectedCategories}
          onChange={setSelectedCategories}
        >
          {categoryList.map((category) => (
            <Checkbox key={category} value={category}>
              {toTitleCase(category)}
            </Checkbox>
          ))}
        </Checkbox.Group>

        <Divider orientation="center">Brand</Divider>
        <Select
          mode="multiple"
          placeholder="Select brands"
          value={selectedBrands}
          onChange={setSelectedBrands}
          style={{ width: "100%" }}
        >
          {brands.map((brand) => (
            <Select.Option key={brand} value={brand}>
              {brand}
            </Select.Option>
          ))}
        </Select>

        <Divider orientation="center">Price Range</Divider>
        <div className="ProductFilterSidebar__PriceRange">
          <Slider
            range
            min={0}
            max={500}
            value={priceRange}
            onChange={onPriceChange}
          />
          <div className="ProductFilterSidebar__PriceInputs">
            <InputNumber
              min={0}
              max={500}
              value={priceRange[0]}
              onChange={(value) => setPriceRange([value || 0, priceRange[1]])}
            />
            <span>-</span>
            <InputNumber
              min={0}
              max={500}
              value={priceRange[1]}
              onChange={(value) => setPriceRange([priceRange[0], value || 0])}
            />
          </div>
        </div>

        <Divider orientation="center">Minimum Rating</Divider>
        <Rate allowClear value={minRating} onChange={setMinRating} />

        <Divider orientation="center">Discount</Divider>
        <Checkbox.Group
          options={discountOptions}
          value={selectedDiscounts}
          onChange={setSelectedDiscounts}
        >
          {discountOptions.map((opt) => (
            <Checkbox key={opt} value={opt}>
              {opt}
            </Checkbox>
          ))}
        </Checkbox.Group>

        <Divider orientation="center">Availability</Divider>
        <Checkbox.Group
          options={availabilityOptions}
          value={availabilityStatus}
          onChange={setAvailabilityStatus}
        >
          {availabilityOptions.map((opt) => (
            <Checkbox key={opt} value={opt}>
              {opt}
            </Checkbox>
          ))}
        </Checkbox.Group>

        <Divider orientation="center">Delivery Time</Divider>
        <Checkbox.Group
          options={deliveryOptions}
          value={selectedDeliveryTimes}
          onChange={setSelectedDeliveryTimes}
        >
          {deliveryOptions.map((opt) => (
            <Checkbox key={opt} value={opt}>
              {opt}
            </Checkbox>
          ))}
        </Checkbox.Group>
      </div>
    </div>
  );
};

export default ProductFilterSidebar;
