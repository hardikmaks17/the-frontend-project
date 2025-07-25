import { useEffect, useState } from "react";
import { Empty, List, Skeleton } from "antd";

// Types
import type { IQuoteItem } from "types/api/quotes";

// Apis
import { getAllQuotes } from "@api/quotes";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";

const GetAll = () => {
  const [quotesList, setQuotesList] = useState<IQuoteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAllQuotes = async () => {
    try {
      const response = await getAllQuotes();
      if (response.status === Status.Success) {
        setQuotesList(response.data.quotes);
        setLoading(false);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllQuotes();
  }, []);

  return (
    <div>
      {loading ? (
        <Skeleton loading={loading} active />
      ) : quotesList.length > 0 ? (
        <List
          size="large"
          pagination={{
            total: quotesList.length,
            showTotal: tableShowTotal,
            defaultPageSize: tableDefaultPageSize,
          }}
          dataSource={quotesList}
          renderItem={(item: IQuoteItem) => (
            <List.Item key={item.id}>
              <List.Item.Meta
                title={item.quote}
                description={`~ ${item.author}`}
              />
            </List.Item>
          )}
          bordered
        />
      ) : (
        <Empty description={noDataFound("quotes")} />
      )}
    </div>
  );
};

export default GetAll;
