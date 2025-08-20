import { useEffect } from "react";
import { Empty, List, Skeleton } from "antd";

// Types
import type { IUser } from "types/api/users";

// Hooks
import { useAppDispatch, useAppSelector } from "@hooks/index";

// Redux
import { fetchUsers } from "@redux/reducers/usersReducer";

// Utils
import { noDataFound } from "@utils/helper";
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";

const GetAll = () => {
  const dispatch = useAppDispatch();
  const { loading, users } = useAppSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      {loading ? (
        <Skeleton loading={loading} active />
      ) : users.length > 0 ? (
        <List
          size="large"
          pagination={{
            total: users.length,
            showTotal: tableShowTotal,
            defaultPageSize: tableDefaultPageSize,
          }}
          dataSource={users}
          renderItem={(item: IUser) => (
            <List.Item key={item.id}>
              <List.Item.Meta
                title={[item.firstName, item.lastName].join(" ")}
                description={`~ ${item.university}`}
              />
            </List.Item>
          )}
          bordered
        />
      ) : (
        <Empty description={noDataFound("users")} />
      )}
    </div>
  );
};

export default GetAll;
