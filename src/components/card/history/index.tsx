import React from "react";
import { Dropdown, message } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import cx from "classnames";
import styles from "./index.module.less";
import img1 from "./images/image1.png";
import img2 from "./images/image2.png";
import img3 from "./images/image3.png";
import { OverviewComponent } from "../../overview";
import { TableComponent } from "../../table";
import classNames from "classnames";
import { datalist, Meeting } from "../../../data";
interface CardProps {
  meeting: Meeting;
}

const CardComponent: React.FC<CardProps> = ({ meeting }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const [visible, setVisible] = React.useState(false);
  const statusClass = styles.history;

  const handle = () => {
    messageApi.info("暂未开放");
  };
  const showTable = () => {
    setVisible(!visible);
  };
  return (
    <div key={meeting.id} className={cx(styles.meetingCard, statusClass)}>
      {contextHolder}
      {/* 下拉上拉按钮 */}
      <div
        className={classNames(styles.toggleBtn, { [styles.show]: visible })}
        onClick={showTable}
      >
        <div className={styles.triangle}></div>
      </div>
      <OverviewComponent meeting={meeting} />
      <div className={styles.line}></div>
      <div className={styles.time}>
        {`${meeting.time[0]} to ${meeting.time[1]}`}
      </div>
      <div className={styles.line}></div>
      <div className={styles.location}>{meeting.location}</div>
      <div className={styles.line}></div>
      <div className={styles.meetingActions}>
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
      </div>
      <div className={classNames(styles.table, { [styles.hiddenTable]: !visible })}>
        <TableComponent data={datalist} />
      </div>
    </div>
  );
};

export default CardComponent;
