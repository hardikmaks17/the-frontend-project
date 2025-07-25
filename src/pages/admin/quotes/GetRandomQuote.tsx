import { useEffect, useState } from "react";
import { Button, Empty, Flex, List, Skeleton } from "antd";

// Types
import type { IQuoteItem } from "types/api/quotes";

// Apis
import { getRandomQuote } from "@api/quotes";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";

const GetRandomQuote = () => {
  const [quotesList, setQuotesList] = useState<IQuoteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchRandomQuote = async () => {
    try {
      const response = await getRandomQuote();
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

  const handleGenerateNew = () => {
    setLoading(true);
    fetchRandomQuote();
  };

  useEffect(() => {
    fetchRandomQuote();
  }, []);

  return (
    <Flex gap="middle" vertical>
      <Flex justify="flex-end">
        <Button type="primary" onClick={handleGenerateNew}>
          Generate New Quote
        </Button>
      </Flex>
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

export default GetRandomQuote;
