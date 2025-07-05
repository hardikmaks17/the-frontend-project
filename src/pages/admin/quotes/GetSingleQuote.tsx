import { useEffect, useState } from "react";
import {
  Button,
  Empty,
  Flex,
  Form,
  InputNumber,
  List,
  message,
  Skeleton,
} from "antd";

// Types
import type { FormProps } from "antd";
import type { IQuoteItem } from "types/api/quotes";

// Apis
import { getSingleQuote } from "@api/quotes";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

type FieldType = {
  quoteID: number;
};

const GetSingleQuote = () => {
  const [quotesList, setQuotesList] = useState<IQuoteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [quoteID, setQuoteID] = useState<number>(1);

  const fetchSingleQuote = async () => {
    try {
      const response = await getSingleQuote(quoteID);
      if (response.status === Status.Success) {
        const quote = [response.data];
        setQuotesList(quote);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const [messageApi, contextHolder] = message.useMessage();

  const openNotification = () => {
    messageApi.error({
      type: "error",
      content: messages.validations.static.fillForm,
    });
  };

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    setQuoteID(values.quoteID);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (error) => {
    console.error("Failed:", error);
    openNotification();
  };

  useEffect(() => {
    fetchSingleQuote();
  }, [quoteID]);

  return (
    <Flex gap="middle" vertical>
      {contextHolder}
      <Form
        initialValues={{ quoteID: quoteID }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        layout="inline"
      >
        <Form.Item<FieldType>
          label="Quote ID"
          name="quoteID"
          rules={[{ required: true, message: messages.validations.required() }]}
        >
          <InputNumber min={1} max={1000} />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
      {loading ? (
        <Skeleton loading={loading} paragraph={{ rows: 1 }} active />
      ) : quotesList.length > 0 ? (
        <List
          size="large"
          dataSource={quotesList}
          renderItem={(item: IQuoteItem) => (
            <List.Item key={item.id}>
              <List.Item.Meta
                title={item.quote}
                description={`~ ${item.author}`}
              />
            </List.Item>
          )}
          loading={loading}
          bordered
        />
      ) : (
        <Empty description={noDataFound("quote")} />
      )}
    </Flex>
  );
};

export default GetSingleQuote;
