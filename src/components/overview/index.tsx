import React from "react";
import { DoubleRightOutlined } from "@ant-design/icons";
import styles from "./index.module.less";
import img1 from "../../components/card/images/image1.png";
import img2 from "../../components/card/images/image2.png";
import img3 from "../../components/card/images/image3.png";
import { Meeting } from "../../App";



interface OverviewProps {
  meeting: Meeting;
}

export const OverviewComponent: React.FC<OverviewProps> = ({ meeting }) => {
  return (
    <div className={styles.overview}>
      <div className={styles.meetingStatus}>
        <span className={styles.tagSky}>天美</span>
        <span className={styles.tagOrange}>
          <span className={styles.dot}></span>王者荣耀
        </span>
      </div>
      <div className={styles.meetingContent}>
        <div className={styles.meetingTitle}>
          {meeting.href ? (
            <a className={styles.link} href="#">{meeting.title}</a>
          ) : (
            <span>{meeting.title}</span>
          )}
          <DoubleRightOutlined style={{ color: "#919191", margin: "0 8px" }} />
          <span className={styles.subTitle}>{meeting.subTitle}</span>
        </div>
        <div className={styles.meetingDetails}>
          <div className={styles.users}>
            <div>
              <span className={styles.label}>创建者</span>
              <div className={styles.avatars}>
                {meeting.host.map((name, i) => {
                  const img =
                    name === "img1" ? img1 : name === "img2" ? img2 : img3;
                  if (i >= 5) return null;
                  return i === 4 ? (
                    <span key={i} className={styles.avatar}>
                      +{meeting.host.length - 4}
                    </span>
                  ) : (
                    <img
                      src={img}
                      alt={name}
                      key={i}
                      className={styles.avatar}
                    />
                  );
                })}
              </div>
            </div>
            <div>
              <span className={styles.label}>协作者</span>
              <div className={styles.avatars}>
                {meeting.participants.map((name, i) => {
                  const img =
                    name === "img1" ? img1 : name === "img2" ? img2 : img3;
                  if (i >= 5) return null;
                  return i === 4 ? (
                    <span key={i} className={styles.avatar}>
                      +{meeting.participants.length - 4}
                    </span>
                  ) : (
                    <img
                      src={img}
                      alt={name}
                      key={i}
                      className={styles.avatar}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
