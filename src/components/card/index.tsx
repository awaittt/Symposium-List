import React from "react";
import { Dropdown, message } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import cx from "classnames";
import styles from "./index.module.less";
import img1 from "./images/image1.png";
import img2 from "./images/image2.png";
import img3 from "./images/image3.png";
import { OverviewComponent } from "../overview";
import { Meeting } from "../../App";

interface CardProps {
  meeting: Meeting;
}

const CardComponent: React.FC<CardProps> = ({ meeting }) => {
  const [messageApi, contextHolder] = message.useMessage();

  const statusClass =
    meeting.status === "ongoing"
      ? styles.ongoing
      : meeting.status === "stopping"
      ? styles.stopping
      : meeting.status === "pending"
      ? styles.pending
      : styles.history;
  const btnText =
    meeting.status === "ongoing"
      ? "进入直播"
      : meeting.status === "stopping"
      ? "继续直播"
      : "开始直播";
  const handle = () => {
    messageApi.info("暂未开放");
  };
  return (
    <div key={meeting.id} className={cx(styles.meetingCard, statusClass)}>
      {contextHolder}
      <OverviewComponent meeting={meeting} />
      <div className={styles.line}></div>
      <div className={styles.time}>
        <p>{meeting.time[0]}</p>
        <p>|</p>
        <p>{meeting.time[1]}</p>
      </div>
      <div className={styles.line}></div>
      <div className={styles.location}>{meeting.location}</div>
      <div className={styles.line}></div>
      <div className={styles.meetingActions}>
        <button
          className={cx(styles.btnPrimary, {
            [styles.normalBtn]: meeting.status !== "ongoing",
          })}
          onClick={handle}
        >
          {btnText}
        </button>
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
    </div>
  );
};

export default CardComponent;
