import {
  DeleteOutlined,
  HistoryOutlined,
  MoreOutlined,
} from "@ant-design/icons";
import styles from "./index.module.less";
import { Dropdown, message } from "antd";
import classNames from "classnames";
import { Data } from "../../data";
export const TableComponent = ({ data }: { data: Data[] }) => {
  const [messageApi, contextHolder] = message.useMessage();

  const handle = () => {
    messageApi.info("暂未开放");
  };
  console.log("table data:", data);
  return (
    <div className={styles.table}>
      {contextHolder}
      {data.map((item, index) => (
        <div
          key={index}
          className={classNames(styles.tableRow, {
            [styles.hrefRow]: item.href,
          })}
        >
          {item.href ? (
            <a href="#" className={styles.link}>
              {item.title}
            </a>
          ) : (
            <div className={styles.title}>{item.title}</div>
          )}
          <div className={styles.time}>
            时间：
            <HistoryOutlined />
            &nbsp;{item.time[0]} - <HistoryOutlined />
            &nbsp;{item.time[1]}
          </div>
          <div className={styles.location}>{item.location}</div>
          <div className={styles.host}>{item.host}</div>
          <div className={styles.operation}>
            {item.operation && item.operation.length > 1 ? (
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "1",
                      label: "复制链接",
                      onClick: handle,
                    },
                    {
                      key: "2",
                      label: "删除",
                      onClick: handle,
                    },
                  ],
                }}
                trigger={["click"]}
              >
                <MoreOutlined className={styles.icon} />
              </Dropdown>
            ) :  (
              <DeleteOutlined onClick={handle} className={classNames(styles.icon,{[styles.hidden]: !item.operation || item.operation.length === 0})} />
            ) }
          </div>
        </div>
      ))}
    </div>
  );
};
