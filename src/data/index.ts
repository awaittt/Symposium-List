export interface Meeting {
  id: string;
  status: "ongoing" | "stopping" | "pending" | "history";
  statusText: string;
  title: string;
  subTitle: string;
  time: string[];
  location: string;
  host: string[];
  participants: string[];
  href?: string;
}

export interface Data {
  title: string;
  time: string[];
  location: string;
  host: string;
  href?: string;
  operation?: string[];
}

// 模拟数据1

export const meetings: Meeting[] = [
  {
    id: "1",
    status: "ongoing",
    statusText: "进行中",
    title: "NGR流失访谈",
    subTitle: "Product",
    time: ["2024-10-11 18:00:00", "2024-10-11 19:00:00"],
    location: "端手游体验室(深圳-D1-0445)",
    host: ["img3", "img2", "img1", "img3", "img3", "img3"],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "2",
    status: "stopping",
    statusText: "暂停中",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-10-11 18:00:00", "2024-10-11 19:00:00"],
    location: "端手游体验室(深圳-D1-0445)",
    host: ["img3", "img2", "img1", "img3", "img3", "img3"],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "3",
    status: "pending",
    statusText: "未开始",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-10-11 18:00:00", "2024-10-11 19:00:00"],
    location: "端手游体验室(深圳-D1-0445)",
    host: [
      "img3",
      "img2",
      "img1",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
    ],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "4",
    status: "history",
    statusText: "历史数据",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-08-19 ", "2024-08-17 "],
    location: "端手游体验室(深圳-D1-0445)",
    host: [
      "img3",
      "img2",
      "img1",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
    ],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "5",
    status: "history",
    statusText: "历史数据",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-08-19 ", "2024-08-17 "],
    location: "端手游体验室(深圳-D1-0445)",
    host: [
      "img3",
      "img2",
      "img1",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
    ],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "6",
    status: "history",
    statusText: "历史数据",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-08-19 ", "2024-08-17 "],
    location: "端手游体验室(深圳-D1-0445)",
    host: [
      "img3",
      "img2",
      "img1",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
    ],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "7",
    status: "history",
    statusText: "历史数据",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-08-19 ", "2024-08-17 "],
    location: "端手游体验室(深圳-D1-0445)",
    host: [
      "img3",
      "img2",
      "img1",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
    ],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
  },
  {
    id: "8",
    status: "history",
    statusText: "历史数据",
    title: "NGR流失访谈",
    subTitle: "Day5 AM",
    time: ["2024-08-19 ", "2024-08-17 "],
    location: "端手游体验室(深圳-D1-0445)",
    host: [
      "img3",
      "img2",
      "img1",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
      "img3",
    ],
    participants: ["img3", "img2", "img1", "img3", "img3", "img3"],
    href: "#",
  },
];


// 历史数据模拟数据
export const datalist: Data[] = [
  {
    title: "NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈",
    time: ["2024-08-19 15:30", "2024-08-19 19:30"],
    location: "端手游体验室(深圳-D1-0445)",
    host: "luceyyang(杨琪丹)",
  },
  {
    title: "NGR流失访谈(4)",
    time: ["2024-08-19 15:30", "2024-08-19 19:30"],
    location: "端手游体验室(深圳-D1-0445)",
    host: "luceyyang(杨琪丹)",
  },
  {
    title: "NGR流失访谈(3)",
    time: ["2024-08-19 15:30", "2024-08-19 19:30"],
    location: "端手游体验室(深圳-D1-0445)",
    host: "luceyyang(杨琪丹)",
    href: "#",
    operation: ["新增", "删除"],
  },
  {
    title: "NGR流失访谈(2)",
    time: ["2024-08-19 15:30", "2024-08-19 19:30"],
    location: "端手游体验室(深圳-D1-0445)",
    host: "luceyyang(杨琪丹)",
  },
  {
    title: "NGR流失访谈(1)",
    time: ["2024-08-19 15:30", "2024-08-19 19:30"],
    location: "端手游体验室(深圳-D1-0445)",
    host: "luceyyang(杨琪丹)",
  },
  {
    title: "test",
    time: ["2024-08-19 15:30", "2024-08-19 19:30"],
    location: "端手游体验室(深圳-D1-0445)",
    host: "luceyyang(杨琪丹)",
    href: "#",
    operation: ["删除"],
  },
];
