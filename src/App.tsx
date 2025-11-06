import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import CardComponent from "./components/card";
import "./App.less";
import HistoryCardComponent from "./components/card/history";
import { meetings } from "./data";



function App() {

  return (
    <div className="layout">
      <div className="top"></div>
      <div className="app">
        <header className="header">
          <div className="header_title">我的座谈会 (999)</div>
          <Input
            prefix={<SearchOutlined style={{color:'#c4c4c4'}}/>}
            placeholder="请输入关键词"
            className="search_input"
          />
        </header>

        <div className="meetings">
          <div className="status-group">
            <div className="status-text">进行中</div>
            {meetings
              .filter((m) => m.status === "ongoing")
              .map((meeting) => (
                <CardComponent key={meeting.id} meeting={meeting} />
              ))}
          </div>

          <div className="status-group">
            <div className="status-text">暂停中</div>
            {meetings
              .filter((m) => m.status === "stopping")
              .map((meeting) => (
                <CardComponent key={meeting.id} meeting={meeting} />
              ))}
          </div>

          <div className="status-group">
            <div className="status-text">未开始</div>
            {meetings
              .filter((m) => m.status === "pending")
              .map((meeting) => (
                <CardComponent key={meeting.id} meeting={meeting} />
              ))}
          </div>
          <div className="status-group">
            <div className="status-text">历史数据</div>
            {meetings
              .filter((m) => m.status === "history")
              .map((meeting) => (
                <HistoryCardComponent key={meeting.id} meeting={meeting} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
