import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Filter,
  Search,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const globalFilterDefs = [
  { key: "platform", placeholder: "全部平台", options: ["Amazon", "eBay", "Wayfair", "OTTO"] },
  { key: "site", placeholder: "全部站点", options: ["美国站", "德国站", "英国站", "法国站", "西班牙站"] },
  { key: "shop", placeholder: "全部店铺", options: ["店铺A", "店铺B", "店铺C", "店铺D", "店铺E", "店铺F"] },
  { key: "category", placeholder: "全部品类", options: ["家居", "汽配", "户外", "3C", "宠物"] },
  { key: "department", placeholder: "全部部门", options: ["运营一部", "运营二部", "商品部", "售后部", "供应链部"] },
  { key: "sales", placeholder: "全部销售人员", options: ["陈杰", "苏晴", "王冲", "李琳", "周雅"] },
  { key: "developer", placeholder: "Listing负责人", options: ["刘晨", "秦书", "吴涛", "何然"] },
];

const overviewMetrics = [
  { label: "退款订单数", value: 1238, delta: 12.6, unit: "单" },
  { label: "退款金额", value: 428600, delta: 8.2, unit: "¥" },
  { label: "退款率", value: 3.86, delta: 0.48, unit: "%" },
  { label: "售后利润侵蚀率", value: 11.4, delta: 1.2, unit: "%" },
];

const trendDataByGranularity = {
  日: [
    { date: "03/16", refundRate: 3.1, refundAmount: 22 },
    { date: "03/17", refundRate: 3.4, refundAmount: 24 },
    { date: "03/18", refundRate: 3.2, refundAmount: 20 },
    { date: "03/19", refundRate: 3.5, refundAmount: 26 },
    { date: "03/20", refundRate: 3.7, refundAmount: 31 },
    { date: "03/21", refundRate: 3.9, refundAmount: 29 },
    { date: "03/22", refundRate: 3.8, refundAmount: 27 },
    { date: "03/23", refundRate: 4.2, refundAmount: 34 },
    { date: "03/24", refundRate: 4.0, refundAmount: 32 },
    { date: "03/25", refundRate: 4.3, refundAmount: 36 },
    { date: "03/26", refundRate: 4.5, refundAmount: 38 },
    { date: "03/27", refundRate: 4.1, refundAmount: 33 },
    { date: "03/28", refundRate: 3.9, refundAmount: 29 },
    { date: "03/29", refundRate: 4.2, refundAmount: 35 },
  ],
  周: [
    { date: "W1", refundRate: 3.2, refundAmount: 146 },
    { date: "W2", refundRate: 3.6, refundAmount: 168 },
    { date: "W3", refundRate: 3.9, refundAmount: 182 },
    { date: "W4", refundRate: 4.3, refundAmount: 201 },
  ],
  月: [
    { date: "11月", refundRate: 2.8, refundAmount: 520 },
    { date: "12月", refundRate: 3.0, refundAmount: 560 },
    { date: "01月", refundRate: 3.3, refundAmount: 610 },
    { date: "02月", refundRate: 3.7, refundAmount: 690 },
    { date: "03月", refundRate: 4.1, refundAmount: 740 },
  ],
};

const problemRankingDimensionOptions = ["平台", "站点", "店铺", "品类", "SKU", "供应商", "发货仓", "头程物流", "尾程物流", "申请人", "审核人"];

const problemRankingDataMap = {
  店铺: [
    { object: "店铺A", objectType: "店铺", refundRate: 5.1, refundAmount: 22462, refundOrders: 90, fullRefundShare: 61.1, avgHandleDays: 3.6, wow: 16.9 },
    { object: "店铺B", objectType: "店铺", refundRate: 4.4, refundAmount: 19459, refundOrders: 79, fullRefundShare: 53.2, avgHandleDays: 4.0, wow: 17.9 },
    { object: "店铺C", objectType: "店铺", refundRate: 3.9, refundAmount: 17482, refundOrders: 50, fullRefundShare: 96.0, avgHandleDays: 3.7, wow: 4.2 },
    { object: "店铺D", objectType: "店铺", refundRate: 3.5, refundAmount: 12741, refundOrders: 37, fullRefundShare: 94.6, avgHandleDays: 3.8, wow: 2.8 },
    { object: "店铺E", objectType: "店铺", refundRate: 3.1, refundAmount: 9094, refundOrders: 40, fullRefundShare: 67.5, avgHandleDays: 3.7, wow: -2.4 },
    { object: "店铺F", objectType: "店铺", refundRate: 2.8, refundAmount: 6333, refundOrders: 31, fullRefundShare: 38.7, avgHandleDays: 4.0, wow: 3.3 },
  ],
  站点: [
    { object: "美国站", objectType: "站点", refundRate: 4.8, refundAmount: 28620, refundOrders: 122, fullRefundShare: 58.6, avgHandleDays: 3.9, wow: 22.4 },
    { object: "德国站", objectType: "站点", refundRate: 4.1, refundAmount: 21480, refundOrders: 93, fullRefundShare: 54.2, avgHandleDays: 3.8, wow: 18.7 },
    { object: "英国站", objectType: "站点", refundRate: 3.4, refundAmount: 16850, refundOrders: 71, fullRefundShare: 49.4, avgHandleDays: 3.6, wow: 9.4 },
    { object: "法国站", objectType: "站点", refundRate: 2.9, refundAmount: 12310, refundOrders: 52, fullRefundShare: 46.3, avgHandleDays: 3.5, wow: -1.8 },
    { object: "西班牙站", objectType: "站点", refundRate: 2.6, refundAmount: 10120, refundOrders: 43, fullRefundShare: 40.7, avgHandleDays: 3.4, wow: 3.1 },
  ],
  平台: [
    { object: "Amazon", objectType: "平台", refundRate: 4.5, refundAmount: 38260, refundOrders: 168, fullRefundShare: 55.1, avgHandleDays: 3.7, wow: 14.8 },
    { object: "eBay", objectType: "平台", refundRate: 3.8, refundAmount: 24820, refundOrders: 109, fullRefundShare: 47.9, avgHandleDays: 3.9, wow: 8.9 },
    { object: "Wayfair", objectType: "平台", refundRate: 3.2, refundAmount: 16740, refundOrders: 76, fullRefundShare: 43.8, avgHandleDays: 4.1, wow: 5.2 },
    { object: "OTTO", objectType: "平台", refundRate: 2.9, refundAmount: 12310, refundOrders: 51, fullRefundShare: 39.2, avgHandleDays: 4.0, wow: 2.4 },
  ],
  品类: [
    { object: "家居", objectType: "品类", refundRate: 4.2, refundAmount: 19540, refundOrders: 82, fullRefundShare: 57.8, avgHandleDays: 3.5, wow: 11.2 },
    { object: "汽配", objectType: "品类", refundRate: 3.8, refundAmount: 17380, refundOrders: 75, fullRefundShare: 49.2, avgHandleDays: 3.8, wow: 8.4 },
    { object: "户外", objectType: "品类", refundRate: 3.3, refundAmount: 14620, refundOrders: 63, fullRefundShare: 44.7, avgHandleDays: 4.0, wow: 6.1 },
    { object: "3C", objectType: "品类", refundRate: 2.9, refundAmount: 11840, refundOrders: 49, fullRefundShare: 41.3, avgHandleDays: 4.2, wow: 3.6 },
  ],
  SKU: [
    { object: "SKU-AR-1024", objectType: "SKU", refundRate: 8.2, refundAmount: 1180, refundOrders: 17, fullRefundShare: 76.5, avgHandleDays: 4.1, wow: 35.2 },
    { object: "SKU-HM-8890", objectType: "SKU", refundRate: 7.1, refundAmount: 940, refundOrders: 12, fullRefundShare: 69.4, avgHandleDays: 3.8, wow: 18.9 },
    { object: "SKU-FX-6612", objectType: "SKU", refundRate: 6.5, refundAmount: 890, refundOrders: 11, fullRefundShare: 65.8, avgHandleDays: 3.9, wow: 12.4 },
  ],
  供应商: [
    { object: "供应商A", objectType: "供应商", refundRate: 5.4, refundAmount: 17200, refundOrders: 68, fullRefundShare: 61.6, avgHandleDays: 3.7, wow: 19.1 },
    { object: "供应商B", objectType: "供应商", refundRate: 4.2, refundAmount: 13300, refundOrders: 53, fullRefundShare: 53.3, avgHandleDays: 3.9, wow: 10.8 },
    { object: "供应商C", objectType: "供应商", refundRate: 3.7, refundAmount: 10840, refundOrders: 41, fullRefundShare: 47.6, avgHandleDays: 4.0, wow: 6.7 },
  ],
  发货仓: [
    { object: "深圳一仓", objectType: "发货仓", refundRate: 4.3, refundAmount: 15980, refundOrders: 59, fullRefundShare: 55.4, avgHandleDays: 3.5, wow: 13.6 },
    { object: "东莞二仓", objectType: "发货仓", refundRate: 3.6, refundAmount: 12630, refundOrders: 44, fullRefundShare: 49.1, avgHandleDays: 3.8, wow: 7.8 },
    { object: "长沙三仓", objectType: "发货仓", refundRate: 3.1, refundAmount: 9820, refundOrders: 37, fullRefundShare: 43.3, avgHandleDays: 3.9, wow: 4.1 },
  ],
  头程物流: [
    { object: "头程A", objectType: "头程物流", refundRate: 3.7, refundAmount: 11820, refundOrders: 42, fullRefundShare: 48.9, avgHandleDays: 4.2, wow: 8.3 },
    { object: "头程B", objectType: "头程物流", refundRate: 3.2, refundAmount: 9540, refundOrders: 35, fullRefundShare: 41.8, avgHandleDays: 4.0, wow: 4.8 },
  ],
  尾程物流: [
    { object: "DHL", objectType: "尾程物流", refundRate: 4.4, refundAmount: 15400, refundOrders: 62, fullRefundShare: 56.3, avgHandleDays: 3.9, wow: 8.7 },
    { object: "UPS", objectType: "尾程物流", refundRate: 3.8, refundAmount: 12100, refundOrders: 48, fullRefundShare: 49.8, avgHandleDays: 4.0, wow: 4.9 },
    { object: "GLS", objectType: "尾程物流", refundRate: 3.1, refundAmount: 8940, refundOrders: 34, fullRefundShare: 43.5, avgHandleDays: 4.1, wow: 2.1 },
  ],
  申请人: [
    { object: "客服A", objectType: "申请人", refundRate: 4.0, refundAmount: 11320, refundOrders: 46, fullRefundShare: 51.7, avgHandleDays: 3.6, wow: 9.8 },
    { object: "客服B", objectType: "申请人", refundRate: 3.5, refundAmount: 9640, refundOrders: 39, fullRefundShare: 46.9, avgHandleDays: 3.8, wow: 6.2 },
  ],
  审核人: [
    { object: "陈露", objectType: "审核人", refundRate: 4.7, refundAmount: 13600, refundOrders: 54, fullRefundShare: 58.1, avgHandleDays: 3.8, wow: 14.2 },
    { object: "赵娟", objectType: "审核人", refundRate: 4.1, refundAmount: 10900, refundOrders: 43, fullRefundShare: 51.4, avgHandleDays: 3.9, wow: 7.6 },
  ],
};

const primaryCauseOptions = [
  { key: "描述不符", children: ["规格不一致", "颜色/款式不符", "功能描述偏差"] },
  { key: "质量问题", children: ["做工瑕疵", "配件缺失", "功能失效"] },
  { key: "物流异常", children: ["包裹破损", "时效延迟", "丢件少件"] },
  { key: "发错漏发", children: ["错发颜色", "漏发配件", "型号发错"] },
];

const analysisDimensionOptions = [
  { key: "站点", label: "站点", rankingDimension: "站点", causeDimension: "站点" },
  { key: "店铺", label: "店铺", rankingDimension: "店铺", causeDimension: "店铺" },
  { key: "产品", label: "产品", rankingDimension: "SKU", causeDimension: "SKU" },
  { key: "供应商", label: "供应商", rankingDimension: "供应商", causeDimension: "供应商" },
  { key: "物流", label: "物流", rankingDimension: "尾程物流", causeDimension: "尾程物流" },
  { key: "运营", label: "运营", rankingDimension: "审核人", causeDimension: "退款审核人" },
];
const metricOptions = ["退款率", "退款单量", "退款金额", "环比变化"];
const rightViewOptions = ["原因排行", "原因分布"];
const attributionTabs = ["SKU", "供应商", "尾程物流", "退款审核人"];
const attributionOptionMap = {
  SKU: ["SKU-AR-1024", "SKU-HM-8890", "SKU-FX-6612", "SKU-QN-5510", "SKU-LT-8831"],
  供应商: ["供应商A", "供应商B", "供应商C", "供应商D"],
  尾程物流: ["DHL", "UPS", "GLS", "FedEx"],
  退款审核人: ["陈露", "赵娟", "李敏", "王珊"],
};

const trendGranularityLabelMap = { 日: "按天看", 周: "按周看", 月: "按月看" };
const problemDimensionLabelMap = {
  平台: "按平台看",
  站点: "按站点看",
  店铺: "按店铺看",
  品类: "按品类看",
  SKU: "按SKU看",
  供应商: "按供应商看",
  发货仓: "按发货仓看",
  头程物流: "按头程物流看",
  尾程物流: "按尾程物流看",
  申请人: "按申请人看",
  审核人: "按审核人看",
  退款审核人: "按审核人看",
};
const metricOptionLabelMap = {
  退款率: "按退款率看",
  退款单量: "按退款单量看",
  退款金额: "按退款金额看",
  环比变化: "按环比变化看",
};
const rightViewLabelMap = { 原因排行: "二级原因分析", 原因分布: "一级原因分布" };
const attributionTabLabelMap = {
  SKU: "按SKU看",
  供应商: "按供应商看",
  尾程物流: "按尾程物流看",
  退款审核人: "按审核人看",
};
const attributionColumnLabelMap = {
  SKU: "SKU",
  供应商: "供应商",
  尾程物流: "尾程物流",
  退款审核人: "审核人",
};

const causeDimensionData = {
  描述不符: {
    站点: {
      ranking: [
        { object: "美国站", refundRate: 4.8, refundOrders: 36, refundAmount: 2460, wow: 22.4, secondary: { "规格不一致": { refundRate: 2.3, refundOrders: 16, refundAmount: 1120, wow: 18.5 }, "颜色/款式不符": { refundRate: 1.4, refundOrders: 11, refundAmount: 720, wow: 29.3 }, "功能描述偏差": { refundRate: 1.1, refundOrders: 9, refundAmount: 620, wow: 15.1 } } },
        { object: "德国站", refundRate: 4.2, refundOrders: 28, refundAmount: 1890, wow: 31.2, secondary: { "规格不一致": { refundRate: 1.2, refundOrders: 8, refundAmount: 540, wow: 12.6 }, "颜色/款式不符": { refundRate: 1.8, refundOrders: 12, refundAmount: 820, wow: 42.1 }, "功能描述偏差": { refundRate: 1.2, refundOrders: 8, refundAmount: 530, wow: 27.8 } } },
        { object: "英国站", refundRate: 3.3, refundOrders: 18, refundAmount: 1280, wow: 9.4, secondary: { "规格不一致": { refundRate: 1.4, refundOrders: 8, refundAmount: 520, wow: 11.4 }, "颜色/款式不符": { refundRate: 1.0, refundOrders: 6, refundAmount: 430, wow: 6.2 }, "功能描述偏差": { refundRate: 0.9, refundOrders: 4, refundAmount: 330, wow: 9.8 } } },
        { object: "法国站", refundRate: 2.7, refundOrders: 13, refundAmount: 860, wow: -4.1, secondary: { "规格不一致": { refundRate: 0.9, refundOrders: 5, refundAmount: 340, wow: -3.1 }, "颜色/款式不符": { refundRate: 1.0, refundOrders: 4, refundAmount: 270, wow: -6.2 }, "功能描述偏差": { refundRate: 0.8, refundOrders: 4, refundAmount: 250, wow: -2.4 } } },
      ],
    },
    店铺: {
      ranking: [
        { object: "店铺A", refundRate: 5.1, refundOrders: 21, refundAmount: 1480, wow: 24.1, secondary: { "规格不一致": { refundRate: 2.4, refundOrders: 10, refundAmount: 720, wow: 20.5 }, "颜色/款式不符": { refundRate: 1.6, refundOrders: 7, refundAmount: 430, wow: 31.2 }, "功能描述偏差": { refundRate: 1.1, refundOrders: 4, refundAmount: 330, wow: 11.4 } } },
        { object: "店铺B", refundRate: 4.4, refundOrders: 18, refundAmount: 1220, wow: 16.9, secondary: { "规格不一致": { refundRate: 1.8, refundOrders: 8, refundAmount: 580, wow: 13.1 }, "颜色/款式不符": { refundRate: 1.5, refundOrders: 6, refundAmount: 380, wow: 22.5 }, "功能描述偏差": { refundRate: 1.1, refundOrders: 4, refundAmount: 260, wow: 9.3 } } },
        { object: "店铺C", refundRate: 3.9, refundOrders: 15, refundAmount: 980, wow: 8.8, secondary: { "规格不一致": { refundRate: 1.6, refundOrders: 6, refundAmount: 410, wow: 8.1 }, "颜色/款式不符": { refundRate: 1.3, refundOrders: 5, refundAmount: 320, wow: 11.6 }, "功能描述偏差": { refundRate: 1.0, refundOrders: 4, refundAmount: 250, wow: 7.1 } } },
      ],
    },
    SKU: {
      ranking: [
        { object: "SKU-AR-1024", refundRate: 8.2, refundOrders: 17, refundAmount: 1180, wow: 35.2, secondary: { "规格不一致": { refundRate: 4.1, refundOrders: 8, refundAmount: 560, wow: 28.4 }, "颜色/款式不符": { refundRate: 2.5, refundOrders: 5, refundAmount: 360, wow: 41.2 }, "功能描述偏差": { refundRate: 1.6, refundOrders: 4, refundAmount: 260, wow: 22.6 } } },
        { object: "SKU-HM-8890", refundRate: 7.1, refundOrders: 12, refundAmount: 940, wow: 18.9, secondary: { "规格不一致": { refundRate: 3.4, refundOrders: 6, refundAmount: 470, wow: 19.8 }, "颜色/款式不符": { refundRate: 2.0, refundOrders: 4, refundAmount: 280, wow: 14.6 }, "功能描述偏差": { refundRate: 1.7, refundOrders: 2, refundAmount: 190, wow: 21.4 } } },
        { object: "SKU-FX-6612", refundRate: 6.5, refundOrders: 11, refundAmount: 890, wow: 12.4, secondary: { "规格不一致": { refundRate: 2.6, refundOrders: 5, refundAmount: 390, wow: 10.2 }, "颜色/款式不符": { refundRate: 2.1, refundOrders: 4, refundAmount: 300, wow: 12.1 }, "功能描述偏差": { refundRate: 1.8, refundOrders: 2, refundAmount: 200, wow: 16.6 } } },
      ],
    },
    供应商: {
      ranking: [
        { object: "供应商A", refundRate: 5.4, refundOrders: 24, refundAmount: 1720, wow: 19.1, secondary: { "规格不一致": { refundRate: 2.5, refundOrders: 10, refundAmount: 710, wow: 15.4 }, "颜色/款式不符": { refundRate: 1.8, refundOrders: 8, refundAmount: 590, wow: 24.1 }, "功能描述偏差": { refundRate: 1.1, refundOrders: 6, refundAmount: 420, wow: 11.6 } } },
        { object: "供应商B", refundRate: 4.2, refundOrders: 19, refundAmount: 1330, wow: 10.8, secondary: { "规格不一致": { refundRate: 1.7, refundOrders: 8, refundAmount: 560, wow: 9.5 }, "颜色/款式不符": { refundRate: 1.5, refundOrders: 6, refundAmount: 400, wow: 13.6 }, "功能描述偏差": { refundRate: 1.0, refundOrders: 5, refundAmount: 370, wow: 8.1 } } },
      ],
    },
    尾程物流: {
      ranking: [
        { object: "DHL", refundRate: 4.4, refundOrders: 22, refundAmount: 1540, wow: 8.7, secondary: { "规格不一致": { refundRate: 1.8, refundOrders: 8, refundAmount: 530, wow: 7.4 }, "颜色/款式不符": { refundRate: 1.6, refundOrders: 8, refundAmount: 570, wow: 9.1 }, "功能描述偏差": { refundRate: 1.0, refundOrders: 6, refundAmount: 440, wow: 8.2 } } },
        { object: "UPS", refundRate: 3.8, refundOrders: 17, refundAmount: 1210, wow: 4.9, secondary: { "规格不一致": { refundRate: 1.6, refundOrders: 7, refundAmount: 490, wow: 5.2 }, "颜色/款式不符": { refundRate: 1.3, refundOrders: 6, refundAmount: 410, wow: 3.1 }, "功能描述偏差": { refundRate: 0.9, refundOrders: 4, refundAmount: 310, wow: 6.0 } } },
      ],
    },
    退款审核人: {
      ranking: [
        { object: "陈露", refundRate: 4.7, refundOrders: 18, refundAmount: 1360, wow: 14.2, secondary: { "规格不一致": { refundRate: 2.1, refundOrders: 8, refundAmount: 570, wow: 13.5 }, "颜色/款式不符": { refundRate: 1.4, refundOrders: 6, refundAmount: 430, wow: 15.2 }, "功能描述偏差": { refundRate: 1.2, refundOrders: 4, refundAmount: 360, wow: 12.0 } } },
        { object: "赵娟", refundRate: 4.1, refundOrders: 15, refundAmount: 1090, wow: 7.6, secondary: { "规格不一致": { refundRate: 1.7, refundOrders: 6, refundAmount: 430, wow: 8.4 }, "颜色/款式不符": { refundRate: 1.3, refundOrders: 5, refundAmount: 330, wow: 7.1 }, "功能描述偏差": { refundRate: 1.1, refundOrders: 4, refundAmount: 330, wow: 7.8 } } },
      ],
    },
  },
  质量问题: {
    站点: {
      ranking: [
        { object: "德国站", refundRate: 3.9, refundOrders: 31, refundAmount: 2140, wow: 17.3, secondary: { "做工瑕疵": { refundRate: 1.8, refundOrders: 14, refundAmount: 980, wow: 16.2 }, "配件缺失": { refundRate: 1.1, refundOrders: 9, refundAmount: 630, wow: 21.4 }, "功能失效": { refundRate: 1.0, refundOrders: 8, refundAmount: 530, wow: 13.6 } } },
        { object: "美国站", refundRate: 3.4, refundOrders: 26, refundAmount: 1890, wow: 9.6, secondary: { "做工瑕疵": { refundRate: 1.6, refundOrders: 11, refundAmount: 790, wow: 10.1 }, "配件缺失": { refundRate: 0.9, refundOrders: 7, refundAmount: 510, wow: 7.8 }, "功能失效": { refundRate: 0.9, refundOrders: 8, refundAmount: 590, wow: 11.2 } } },
      ],
    },
    店铺: { ranking: [] },
    SKU: { ranking: [] },
    供应商: { ranking: [] },
    尾程物流: { ranking: [] },
    退款审核人: { ranking: [] },
  },
  物流异常: {
    站点: {
      ranking: [
        { object: "美国站", refundRate: 2.9, refundOrders: 24, refundAmount: 1760, wow: 26.2, secondary: { "包裹破损": { refundRate: 1.2, refundOrders: 10, refundAmount: 770, wow: 21.3 }, "时效延迟": { refundRate: 1.0, refundOrders: 8, refundAmount: 590, wow: 31.6 }, "丢件少件": { refundRate: 0.7, refundOrders: 6, refundAmount: 400, wow: 24.1 } } },
        { object: "德国站", refundRate: 2.4, refundOrders: 18, refundAmount: 1320, wow: 19.8, secondary: { "包裹破损": { refundRate: 0.9, refundOrders: 7, refundAmount: 510, wow: 18.4 }, "时效延迟": { refundRate: 0.8, refundOrders: 6, refundAmount: 450, wow: 22.0 }, "丢件少件": { refundRate: 0.7, refundOrders: 5, refundAmount: 360, wow: 18.1 } } },
      ],
    },
    店铺: { ranking: [] },
    SKU: { ranking: [] },
    供应商: { ranking: [] },
    尾程物流: { ranking: [] },
    退款审核人: { ranking: [] },
  },
  发错漏发: {
    站点: {
      ranking: [
        { object: "英国站", refundRate: 2.3, refundOrders: 16, refundAmount: 1180, wow: 11.5, secondary: { "错发颜色": { refundRate: 0.9, refundOrders: 6, refundAmount: 420, wow: 10.9 }, "漏发配件": { refundRate: 0.8, refundOrders: 5, refundAmount: 390, wow: 12.4 }, "型号发错": { refundRate: 0.6, refundOrders: 5, refundAmount: 370, wow: 11.0 } } },
        { object: "美国站", refundRate: 2.0, refundOrders: 13, refundAmount: 940, wow: 6.8, secondary: { "错发颜色": { refundRate: 0.8, refundOrders: 5, refundAmount: 350, wow: 7.1 }, "漏发配件": { refundRate: 0.7, refundOrders: 4, refundAmount: 280, wow: 6.3 }, "型号发错": { refundRate: 0.5, refundOrders: 4, refundAmount: 310, wow: 7.0 } } },
      ],
    },
    店铺: { ranking: [] },
    SKU: { ranking: [] },
    供应商: { ranking: [] },
    尾程物流: { ranking: [] },
    退款审核人: { ranking: [] },
  },
};

function safeFixed(value, digits = 1) {
  return (typeof value === "number" && Number.isFinite(value) ? value : 0).toFixed(digits);
}

function getProblemMetricValue(row, metric) {
  if (metric === "退款率") return row.refundRate;
  if (metric === "退款金额") return row.refundAmount;
  if (metric === "退款单量") return row.refundOrders;
  if (metric === "全额退款占比") return row.fullRefundShare;
  if (metric === "平均处理周期") return row.avgHandleDays;
  return row.wow;
}

function formatMetric(value, metric) {
  const safeValue = typeof value === "number" && Number.isFinite(value) ? value : 0;
  if (metric === "退款金额") return `¥${safeValue.toLocaleString()}`;
  if (metric === "退款率") return `${safeValue.toFixed(1)}%`;
  if (metric === "环比变化") return `${safeValue > 0 ? "+" : ""}${safeValue.toFixed(1)}%`;
  return `${safeValue}单`;
}

function getMetricValue(row, metric) {
  if (metric === "退款率") return row.refundRate ?? 0;
  if (metric === "退款金额") return row.refundAmount ?? 0;
  if (metric === "环比变化") return row.wow ?? 0;
  return row.refundOrders ?? 0;
}

function clampToColor(value, max) {
  if (!max || max <= 0) return 0.08;
  return Math.max(0.08, value / max);
}

function MiniTrend({ label, base, wow }) {
  const seed = Array.from(label).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const points = Array.from({ length: 14 }).map((_, index) => {
    const wave = Math.sin((index + (seed % 5)) * 0.7) * 0.18;
    const drift = (wow / 100) * (index / 13) * 1.2;
    const noise = (((seed + index * 17) % 9) / 100) - 0.04;
    return Math.max(0.2, base / 8 + 0.45 + wave + drift + noise);
  });
  const max = Math.max(...points);
  const min = Math.min(...points);
  const normalized = points.map((value, index) => {
    const x = (index / (points.length - 1)) * 100;
    const y = 24 - ((value - min) / Math.max(max - min, 0.01)) * 18;
    return `${x},${y}`;
  });

  return (
    <svg viewBox="0 0 100 28" className="h-8 w-[120px]">
      <line x1="0" y1="18" x2="100" y2="18" stroke="#86efac" strokeDasharray="3 3" strokeWidth="1.2" />
      <polyline fill="none" stroke="#3b82f6" strokeWidth="1.8" points={normalized.join(" ")} />
    </svg>
  );
}

function MetricPill({ active, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition ${
        active ? "bg-slate-900 text-white shadow" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
      }`}
    >
      {label}
    </button>
  );
}

function FilterChip({ label, active = false, onClick, hasValue = false }) {
  return (
    <button
      onClick={onClick}
      className={`flex h-12 items-center gap-2 rounded-xl border px-4 text-sm transition ${
        active ? "border-blue-500 bg-white text-slate-900 shadow-sm" : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
      }`}
    >
      <span className={hasValue ? "text-slate-900" : "text-slate-400"}>{label}</span>
      {active ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
    </button>
  );
}

function GlobalFilterDropdown({ def, selected, searchValue, onSearchChange, onToggleOption, onToggleAll }) {
  const filteredOptions = def.options.filter((option) => option.toLowerCase().includes(searchValue.toLowerCase()));
  const allChecked = selected.length === def.options.length;

  return (
    <div className="absolute left-0 top-[56px] z-20 w-[248px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      <div className="border-b border-slate-100 p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="查找筛选项"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none transition focus:border-blue-500"
          />
        </div>
      </div>
      <div className="max-h-[260px] overflow-auto py-2">
        <button onClick={onToggleAll} className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">
          <span className={`flex h-4 w-4 items-center justify-center rounded border ${allChecked ? "border-blue-500 bg-blue-500 text-white" : "border-slate-300 bg-white"}`}>
            {allChecked && <Check className="h-3 w-3" />}
          </span>
          <span>全部选择</span>
        </button>
        {filteredOptions.map((option) => {
          const checked = selected.includes(option);
          return (
            <button key={option} onClick={() => onToggleOption(option)} className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">
              <span className={`flex h-4 w-4 items-center justify-center rounded border ${checked ? "border-blue-500 bg-blue-500 text-white" : "border-slate-300 bg-white"}`}>
                {checked && <Check className="h-3 w-3" />}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SingleSelectDropdown({ label, valueLabel, options, open, onToggle, onSelect, widthClass = "w-[220px]" }) {
  return (
    <div className={`relative max-w-full ${widthClass}`}>
      {label && <div className="mb-2 text-xs font-medium text-slate-500">{label}</div>}
      <button
        onClick={onToggle}
        className="flex h-11 w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm transition hover:border-slate-300"
      >
        <span className="truncate">{valueLabel}</span>
        {open ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          {options.map((option) => {
            const selected = option.label === valueLabel;
            return (
              <button
                key={option.key}
                onClick={() => onSelect(option.key)}
                className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition ${
                  selected ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{option.label}</span>
                {selected ? <Check className="h-4 w-4" /> : null}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SectionCard({ title, subtitle, right, children }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <div className="text-sm text-slate-500">{subtitle}</div>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">{title}</h3>
        </div>
        {right}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="flex h-[220px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">{text}</div>;
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-medium text-slate-900">{label}</div>
      {payload.map((item, index) => (
        <div key={index} className="flex items-center justify-between gap-4 text-slate-600">
          <span>{item.name}</span>
          <span className="font-medium text-slate-900">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

function SortableHeader({ label, sortKey, activeKey, direction, onSort }) {
  const active = sortKey === activeKey;
  return (
    <button onClick={() => onSort(sortKey)} className={`inline-flex items-center gap-1 ${active ? "text-slate-900" : "text-slate-500 hover:text-slate-700"}`}>
      <span>{label}</span>
      <span className="relative inline-flex h-4 w-4 items-center justify-center">
        <ArrowUpDown className="h-3.5 w-3.5" />
        {active && <span className="absolute -bottom-1 text-[9px] leading-none">{direction === "desc" ? "↓" : "↑"}</span>}
      </span>
    </button>
  );
}

export default function AfterSalesDashboardInteractivePrototype() {
  const [activePage, setActivePage] = useState("一级原因 → 二级原因");
  const [primaryCause, setPrimaryCause] = useState("描述不符");
  const [secondaryCause, setSecondaryCause] = useState("规格不一致");
  const [analysisDimension, setAnalysisDimension] = useState("店铺");
  const [metric, setMetric] = useState("退款率");
  const [rightView, setRightView] = useState("原因排行");
  const [trendGranularity, setTrendGranularity] = useState("日");
  const [problemDimension, setProblemDimension] = useState("店铺");
  const [problemMetric, setProblemMetric] = useState("退款率");
  const [problemSortDirection, setProblemSortDirection] = useState("desc");
  const [selectedObject, setSelectedObject] = useState("店铺A");
  const [landingTab, setLandingTab] = useState("SKU");
  const [handoffView, setHandoffView] = useState("问题分布");
  const [detailExpanded, setDetailExpanded] = useState(false);
  const [openCauseControl, setOpenCauseControl] = useState(null);
  const [openGlobalFilter, setOpenGlobalFilter] = useState(null);
  const [globalFilterSearch, setGlobalFilterSearch] = useState("");
  const [selectedGlobalFilters, setSelectedGlobalFilters] = useState({
    platform: [],
    site: [],
    shop: [],
    category: [],
    department: [],
    sales: [],
    developer: [],
  });

  const trendData = useMemo(() => trendDataByGranularity[trendGranularity] || trendDataByGranularity["日"], [trendGranularity]);
  const analysisDimensionConfig = useMemo(
    () => analysisDimensionOptions.find((item) => item.key === analysisDimension) || analysisDimensionOptions[1],
    [analysisDimension]
  );
  const analysisDimensionSelectOptions = useMemo(
    () => analysisDimensionOptions.map((item) => ({ key: item.key, label: item.label })),
    []
  );
  const causeMetricSelectOptions = useMemo(
    () => metricOptions.map((item) => ({ key: item, label: item })),
    []
  );
  const problemToAnalysisDimensionMap = {
    站点: "站点",
    店铺: "店铺",
    SKU: "产品",
    供应商: "供应商",
    尾程物流: "物流",
    审核人: "运营",
  };

  const problemRankingRows = useMemo(() => {
    const source = problemRankingDataMap[problemDimension] || [];
    const sorted = [...source].sort((a, b) => getProblemMetricValue(b, problemMetric) - getProblemMetricValue(a, problemMetric));
    return problemSortDirection === "desc" ? sorted : sorted.reverse();
  }, [problemDimension, problemMetric, problemSortDirection]);

  const analysisObjectRows = useMemo(() => {
    const source = problemRankingDataMap[analysisDimensionConfig.rankingDimension] || [];
    const sorted = [...source].sort((a, b) => getProblemMetricValue(b, problemMetric) - getProblemMetricValue(a, problemMetric));
    const ordered = problemSortDirection === "desc" ? sorted : sorted.reverse();
    return ordered.filter((row) =>
      primaryCauseOptions.some((cause) =>
        (causeDimensionData?.[cause.key]?.[analysisDimensionConfig.causeDimension]?.ranking || []).some((item) => item.object === row.object)
      )
    );
  }, [analysisDimensionConfig, problemMetric, problemSortDirection]);

  const quickSwitchRows = useMemo(() => {
    const rows = analysisObjectRows.slice(0, 6);
    const activeRow = analysisObjectRows.find((row) => row.object === selectedObject);
    if (activeRow && !rows.some((row) => row.object === activeRow.object)) {
      return [...rows.slice(0, 5), activeRow];
    }
    return rows;
  }, [analysisObjectRows, selectedObject]);

  const secondaryOptions = useMemo(() => {
    const current = primaryCauseOptions.find((item) => item.key === primaryCause);
    return current?.children || [];
  }, [primaryCause]);

  const objectPrimaryCauseRows = useMemo(() => {
    return primaryCauseOptions
      .map((cause) => {
        const ranking = causeDimensionData?.[cause.key]?.[analysisDimensionConfig.causeDimension]?.ranking || [];
        const row = ranking.find((item) => item.object === selectedObject);
        if (!row) return null;
        return {
          key: cause.key,
          secondaryList: Object.entries(row.secondary || {})
            .map(([name, value]) => ({ name, ...value }))
            .sort((a, b) => b.refundOrders - a.refundOrders),
          ...row,
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.refundOrders - a.refundOrders);
  }, [analysisDimensionConfig, selectedObject]);

  const activePrimaryCauseRow = useMemo(() => {
    if (!objectPrimaryCauseRows.length) return null;
    return objectPrimaryCauseRows.find((row) => row.key === primaryCause) || objectPrimaryCauseRows[0] || null;
  }, [objectPrimaryCauseRows, primaryCause]);
  const maxObjectPrimaryOrders = useMemo(
    () => objectPrimaryCauseRows.reduce((max, row) => Math.max(max, row.refundOrders ?? 0), 0),
    [objectPrimaryCauseRows]
  );

  const currentRanking = useMemo(() => {
    const source = causeDimensionData?.[primaryCause]?.[analysisDimensionConfig.causeDimension]?.ranking || [];
    return [...source].sort((a, b) => getMetricValue(b, metric) - getMetricValue(a, metric));
  }, [analysisDimensionConfig, metric, primaryCause]);

  const activeObject = useMemo(() => {
    return currentRanking.find((row) => row.object === selectedObject) || currentRanking[0] || null;
  }, [currentRanking, selectedObject]);

  const secondaryRows = useMemo(() => {
    return activePrimaryCauseRow?.secondaryList || [];
  }, [activePrimaryCauseRow]);

  const selectedSecondaryRow = useMemo(() => {
    if (!secondaryRows.length) return null;
    return secondaryRows.find((row) => row.name === secondaryCause) || secondaryRows[0] || null;
  }, [secondaryRows, secondaryCause]);

  const heatmapMatrix = useMemo(() => {
    return currentRanking.map((row) => ({
      object: row.object,
      values: secondaryOptions.map((option) => ({
        name: option,
        refundOrders: row.secondary?.[option]?.refundOrders ?? 0,
        refundRate: row.secondary?.[option]?.refundRate ?? 0,
      })),
    }));
  }, [currentRanking, secondaryOptions]);

  const maxHeatmapValue = useMemo(() => {
    const values = heatmapMatrix.flatMap((row) => row.values.map((item) => item.refundOrders));
    return Math.max(...values, 1);
  }, [heatmapMatrix]);

  const attributionRows = useMemo(() => {
    if (!selectedSecondaryRow) return [];
    const weights = [0.42, 0.28, 0.18, 0.12, 0.08];
    const names = attributionOptionMap[landingTab] || [];
    return names.map((name, index) => ({
      name,
      share: weights[index] || 0.06,
      refundOrders: Math.max(1, Math.round((selectedSecondaryRow.refundOrders ?? 0) * (weights[index] || 0.06))),
      refundRate: Math.max(0.2, Number((((selectedSecondaryRow.refundRate ?? 0) * ((weights[index] || 0.06) * 1.65))).toFixed(1))),
      wow: Number((((selectedSecondaryRow.wow ?? 0) * (1 - index * 0.18))).toFixed(1)),
    }));
  }, [landingTab, selectedSecondaryRow]);

  const detailTableRows = useMemo(() => {
    return currentRanking.flatMap((item) =>
      Object.entries(item.secondary).map(([secName, sec]) => ({
        primaryCause,
        secondaryCause: secName,
        objectType: analysisDimensionConfig.label,
        objectName: item.object,
        ordersBase: Math.round(sec.refundOrders / Math.max(sec.refundRate / 100, 0.01)),
        refundOrders: sec.refundOrders,
        refundRate: sec.refundRate,
        refundAmount: sec.refundAmount,
        wow: sec.wow,
      }))
    );
  }, [analysisDimensionConfig, currentRanking, primaryCause]);

  const sortedDetailRows = useMemo(() => {
    return [...detailTableRows].sort((a, b) => {
      if (metric === "退款率") return b.refundRate - a.refundRate;
      if (metric === "退款金额") return b.refundAmount - a.refundAmount;
      if (metric === "环比变化") return b.wow - a.wow;
      return b.refundOrders - a.refundOrders;
    });
  }, [detailTableRows, metric]);

  useEffect(() => {
    if (secondaryOptions.length && !secondaryOptions.includes(secondaryCause)) {
      setSecondaryCause(secondaryOptions[0]);
    }
  }, [secondaryCause, secondaryOptions]);

  useEffect(() => {
    if (!analysisObjectRows.length) return;
    if (!analysisObjectRows.some((row) => row.object === selectedObject)) {
      setSelectedObject(analysisObjectRows[0].object);
    }
  }, [analysisObjectRows, selectedObject]);

  useEffect(() => {
    if (!objectPrimaryCauseRows.length) return;
    if (!objectPrimaryCauseRows.some((row) => row.key === primaryCause)) {
      setPrimaryCause(objectPrimaryCauseRows[0].key);
    }
  }, [objectPrimaryCauseRows, primaryCause]);

  useEffect(() => {
    if (problemDimension !== analysisDimensionConfig.rankingDimension) {
      setProblemDimension(analysisDimensionConfig.rankingDimension);
    }
  }, [analysisDimensionConfig, problemDimension]);

  useEffect(() => {
    setDetailExpanded(false);
  }, [analysisDimension, primaryCause, selectedObject, secondaryCause]);

  const getFilterChipLabel = (def) => {
    const selected = selectedGlobalFilters[def.key] || [];
    if (!selected.length) return def.placeholder;
    if (selected.length === 1) return selected[0];
    return `${selected[0]} +${selected.length - 1}`;
  };

  const toggleGlobalOption = (filterKey, option) => {
    setSelectedGlobalFilters((prev) => {
      const current = prev[filterKey] || [];
      const next = current.includes(option) ? current.filter((item) => item !== option) : [...current, option];
      return { ...prev, [filterKey]: next };
    });
  };

  const toggleGlobalAll = (filterKey) => {
    const def = globalFilterDefs.find((item) => item.key === filterKey);
    if (!def) return;
    setSelectedGlobalFilters((prev) => {
      const current = prev[filterKey] || [];
      const next = current.length === def.options.length ? [] : [...def.options];
      return { ...prev, [filterKey]: next };
    });
  };

  const resetGlobalFilters = () => {
    setSelectedGlobalFilters({ platform: [], site: [], shop: [], category: [], department: [], sales: [], developer: [] });
    setOpenGlobalFilter(null);
    setGlobalFilterSearch("");
  };

  const handleProblemSort = (sortKey) => {
    if (problemMetric === sortKey) {
      setProblemSortDirection(problemSortDirection === "desc" ? "asc" : "desc");
    } else {
      setProblemMetric(sortKey);
      setProblemSortDirection("desc");
    }
  };

  const handleDrillIntoCause = (row) => {
    setSelectedObject(row.object);
    setActivePage("一级原因 → 二级原因");
    const mappedDimension = problemToAnalysisDimensionMap[problemDimension];
    if (mappedDimension) {
      setAnalysisDimension(mappedDimension);
    }
    requestAnimationFrame(() => {
      document.getElementById("cause-analysis-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8] text-slate-900">
      <div className="mx-auto max-w-[1600px] px-6 py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm text-slate-500">售后经营分析 / 退款问题定位</div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">退款问题分析看板</h1>
            <p className="mt-2 text-sm text-slate-500">先找重点对象，再按一级原因进入二级原因，最后查看分布与详情。</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Filter className="h-4 w-4" />
              分析范围：近14天｜4个平台｜5个站点｜6个店铺｜5个品类
            </div>
          </div>
        </div>

        <div className="mb-6 rounded-[24px] border border-slate-200 bg-[#efe9dc] p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            {globalFilterDefs.map((def) => {
              const selected = selectedGlobalFilters[def.key] || [];
              const active = openGlobalFilter === def.key;
              return (
                <div key={def.key} className="relative">
                  <FilterChip
                    label={getFilterChipLabel(def)}
                    active={active}
                    hasValue={selected.length > 0}
                    onClick={() => {
                      setGlobalFilterSearch("");
                      setOpenGlobalFilter(active ? null : def.key);
                    }}
                  />
                  {active && (
                    <GlobalFilterDropdown
                      def={def}
                      selected={selected}
                      searchValue={globalFilterSearch}
                      onSearchChange={setGlobalFilterSearch}
                      onToggleOption={(option) => toggleGlobalOption(def.key, option)}
                      onToggleAll={() => toggleGlobalAll(def.key)}
                    />
                  )}
                </div>
              );
            })}
            <div className="flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 shadow-sm">
              <span>2026-03-16 - 2026-03-29</span>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </div>
            <button onClick={resetGlobalFilters} className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-400">
              清空筛选
            </button>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {["先看整体情况", "先找重点对象", "一级原因 → 二级原因", "分布与详情"].map((tab) => (
            <MetricPill key={tab} active={tab === activePage} label={tab} onClick={() => setActivePage(tab)} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-12">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {overviewMetrics.map((item) => {
                const isPercent = item.unit === "%";
                return (
                  <div key={item.label} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="text-sm text-slate-500">{item.label}</div>
                    <div className="mt-3 flex items-end justify-between">
                      <div className="text-3xl font-semibold tracking-tight">
                        {item.unit === "¥" ? `¥${item.value.toLocaleString()}` : `${item.value}${isPercent ? "%" : item.unit}`}
                      </div>
                      <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${item.delta >= 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}>
                        {item.delta >= 0 ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                        {item.delta >= 0 ? "+" : ""}
                        {item.delta}
                        {isPercent ? "pp" : "%"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="xl:col-span-12">
            <SectionCard
              title="先看退款走势"
              subtitle="先判断最近问题是在扩大还是回落"
              right={<div className="flex gap-2">{["日", "周", "月"].map((item) => <MetricPill key={item} active={item === trendGranularity} label={trendGranularityLabelMap[item]} onClick={() => setTrendGranularity(item)} />)}</div>}
            >
              <div className="h-[360px] w-full">
                <ResponsiveContainer>
                  <LineChart data={trendData}>
                    <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="left" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="refundRate" name="退款率(%)" stroke="#0f172a" strokeWidth={2.5} dot={false} />
                    <Line yAxisId="right" type="monotone" dataKey="refundAmount" name="退款金额(万元)" stroke="#64748b" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>
          </div>

          <div className="xl:col-span-12">
            <SectionCard title="先找重点对象" subtitle="用排行榜先锁定当前范围内最需要优先排查的对象">
              <div className="space-y-5">
                <div className="rounded-[22px] border border-slate-200 bg-slate-50/90 px-5 py-4">
                  <div className="text-sm text-slate-500">先按谁看问题</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {problemRankingDimensionOptions.map((item) => (
                      <MetricPill key={item} active={item === problemDimension} label={problemDimensionLabelMap[item]} onClick={() => setProblemDimension(item)} />
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-[22px] border border-slate-200">
                  <div className="grid grid-cols-[56px_minmax(0,1.45fr)_140px_100px_120px_96px_120px_120px_92px_110px] bg-slate-50 px-4 py-3 text-xs font-medium text-slate-500">
                    <div>排名</div>
                    <div>重点对象</div>
                    <div>近期变化</div>
                    <div className="text-right"><SortableHeader label="退款率" sortKey="退款率" activeKey={problemMetric} direction={problemSortDirection} onSort={handleProblemSort} /></div>
                    <div className="text-right"><SortableHeader label="退款金额" sortKey="退款金额" activeKey={problemMetric} direction={problemSortDirection} onSort={handleProblemSort} /></div>
                    <div className="text-right"><SortableHeader label="退款单量" sortKey="退款单量" activeKey={problemMetric} direction={problemSortDirection} onSort={handleProblemSort} /></div>
                    <div className="text-right"><SortableHeader label="全额退款占比" sortKey="全额退款占比" activeKey={problemMetric} direction={problemSortDirection} onSort={handleProblemSort} /></div>
                    <div className="text-right"><SortableHeader label="平均处理周期" sortKey="平均处理周期" activeKey={problemMetric} direction={problemSortDirection} onSort={handleProblemSort} /></div>
                    <div className="text-right"><SortableHeader label="环比变化" sortKey="环比变化" activeKey={problemMetric} direction={problemSortDirection} onSort={handleProblemSort} /></div>
                    <div className="text-right">一级原因下钻</div>
                  </div>
                  <div>
                    {problemRankingRows.map((row, index) => {
                      const selected = selectedObject === row.object;
                      const canDrillIntoCause = Boolean(problemToAnalysisDimensionMap[problemDimension]);
                      return (
                        <div key={`${problemDimension}-${row.object}-${index}`} className={`grid grid-cols-[56px_minmax(0,1.45fr)_140px_100px_120px_96px_120px_120px_92px_110px] items-center border-t border-slate-100 px-4 py-3 text-sm ${selected ? "bg-blue-50/50" : "bg-white hover:bg-slate-50"}`}>
                          <div>
                            <div className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-semibold ${index < 3 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"}`}>
                              {index + 1}
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <div className="truncate font-medium text-slate-900">{row.object}</div>
                              {selected && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-medium text-blue-700">当前</span>}
                            </div>
                            <div className="mt-1 text-xs text-slate-500">{row.objectType}</div>
                          </div>
                          <div>
                            <MiniTrend label={row.object} base={row.refundRate} wow={row.wow} />
                          </div>
                          <div className="text-right font-semibold text-slate-900">{safeFixed(row.refundRate)}%</div>
                          <div className="text-right text-slate-700">¥{row.refundAmount.toLocaleString()}</div>
                          <div className="text-right text-slate-700">{row.refundOrders}单</div>
                          <div className="text-right text-slate-700">{safeFixed(row.fullRefundShare)}%</div>
                          <div className="text-right text-slate-700">{safeFixed(row.avgHandleDays)}天</div>
                          <div className={`text-right ${(row.wow ?? 0) > 0 ? "text-rose-500" : "text-emerald-600"}`}>{(row.wow ?? 0) > 0 ? "+" : ""}{safeFixed(row.wow)}%</div>
                          <div className="flex justify-end">
                            <button
                              onClick={() => canDrillIntoCause && handleDrillIntoCause(row)}
                              disabled={!canDrillIntoCause}
                              className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                                canDrillIntoCause ? "border-slate-200 text-slate-700 hover:border-slate-300" : "cursor-not-allowed border-slate-100 text-slate-300"
                              }`}
                            >
                              {canDrillIntoCause ? "查看一级原因" : "暂不支持"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>

          <div id="cause-analysis-section" className="xl:col-span-12">
            <SectionCard
              title="一级原因 → 二级原因下钻"
              subtitle="围绕当前分析对象，按一级原因进入二级原因与详情下钻"
              right={
                <SingleSelectDropdown
                  label="分析指标"
                  valueLabel={metricOptionLabelMap[metric]}
                  options={causeMetricSelectOptions.map((item) => ({ key: item.key, label: metricOptionLabelMap[item.key] }))}
                  open={openCauseControl === "metric"}
                  onToggle={() => setOpenCauseControl(openCauseControl === "metric" ? null : "metric")}
                  onSelect={(value) => {
                    setMetric(value);
                    setOpenCauseControl(null);
                  }}
                  widthClass="w-[188px]"
                />
              }
            >
              <div className="space-y-5">
                <div className="rounded-[24px] border border-slate-200 bg-gradient-to-r from-slate-50 via-white to-slate-50/70 px-5 py-4">
                  <div className="grid gap-4 xl:grid-cols-[240px_280px_minmax(0,1fr)] xl:items-start">
                    <div>
                      <div className="text-xs font-medium tracking-[0.08em] text-slate-400">当前分析对象</div>
                      <h4 className="mt-2 text-xl font-semibold text-slate-900">
                        {analysisDimensionConfig.label} / {selectedObject || "未选择"}
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">已承接上方对象定位结果，可在当前分析维度下继续切换对象并向下钻取原因。</p>
                    </div>

                    <div className="xl:border-l xl:border-slate-200 xl:pl-5">
                      <SingleSelectDropdown
                        label="分析维度"
                        valueLabel={analysisDimensionConfig.label}
                        options={analysisDimensionSelectOptions}
                        open={openCauseControl === "analysisDimension"}
                        onToggle={() => setOpenCauseControl(openCauseControl === "analysisDimension" ? null : "analysisDimension")}
                        onSelect={(value) => {
                          setAnalysisDimension(value);
                          setOpenCauseControl(null);
                        }}
                        widthClass="w-full max-w-[200px]"
                      />
                    </div>

                    <div className="xl:border-l xl:border-slate-200 xl:pl-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-xs font-medium text-slate-500">同维度重点对象</div>
                        <div className="text-xs text-slate-400">当前分析维度前 {quickSwitchRows.length} 个重点对象</div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {quickSwitchRows.map((row) => {
                          const selected = row.object === selectedObject;
                          return (
                            <button
                              key={`${analysisDimension}-${row.object}`}
                              onClick={() => setSelectedObject(row.object)}
                              className={`min-w-[132px] rounded-[18px] border px-3.5 py-2.5 text-left transition ${
                                selected ? "border-slate-900 bg-slate-900 text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                              }`}
                            >
                              <div className="truncate text-sm font-medium">{row.object}</div>
                              <div className={`mt-1 text-[11px] ${selected ? "text-slate-200" : "text-slate-500"}`}>
                                退款率 {safeFixed(row.refundRate)}% · {row.refundOrders}单
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 xl:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)]">
                  <div className="rounded-[22px] border border-slate-200 bg-white p-5">
                    <div className="mb-4 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-sm text-slate-500">一级原因入口</div>
                        <h4 className="mt-1 text-lg font-semibold text-slate-900">一级原因排行</h4>
                      </div>
                      <div className="text-xs text-slate-400">从当前分析对象进入一级原因下钻</div>
                    </div>

                    {!objectPrimaryCauseRows.length ? (
                      <EmptyState text="当前分析对象在该维度下暂无一级原因数据，请切换分析维度或对象。" />
                    ) : (
                      <div className="space-y-2.5">
                        {objectPrimaryCauseRows.map((row) => {
                          const selected = row.key === activePrimaryCauseRow?.key;
                          return (
                            <button
                              key={row.key}
                              onClick={() => setPrimaryCause(row.key)}
                              className={`group relative w-full overflow-hidden rounded-[18px] border px-4 py-3 text-left transition ${
                                selected ? "border-blue-200 bg-blue-50/70 shadow-sm" : "border-transparent bg-slate-50 hover:border-slate-200 hover:bg-white"
                              }`}
                            >
                              <div className={`absolute inset-y-3 left-0 w-1 rounded-r-full ${selected ? "bg-blue-600" : "bg-slate-200 transition group-hover:bg-slate-300"}`} />
                              <div className="pl-3">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <div className={`truncate font-medium ${selected ? "text-blue-700" : "text-slate-900"}`}>{row.key}</div>
                                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                                      <span>退款率 {safeFixed(row.refundRate)}%</span>
                                      <span className="text-slate-300">/</span>
                                      <span>退款单量 {row.refundOrders}单</span>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-sm font-semibold text-slate-900">¥{row.refundAmount.toLocaleString()}</div>
                                    <div className={`mt-1 text-xs ${(row.wow ?? 0) > 0 ? "text-rose-500" : "text-emerald-600"}`}>{(row.wow ?? 0) > 0 ? "+" : ""}{safeFixed(row.wow)}%</div>
                                  </div>
                                </div>
                                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                                  <div className={`h-full rounded-full ${selected ? "bg-blue-600" : "bg-slate-300"}`} style={{ width: `${Math.max((row.refundOrders / Math.max(maxObjectPrimaryOrders || 1, 1)) * 100, 10)}%` }} />
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="rounded-[22px] border border-slate-200 bg-white p-5">
                    <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
                      <div>
                        <div className="text-sm text-slate-500">{rightView === "原因排行" ? "二级原因展开" : "一级原因分布"}</div>
                        <h4 className="mt-1 text-lg font-semibold text-slate-900">
                          {rightView === "原因排行" ? `“${activePrimaryCauseRow?.key || "当前一级原因"}”下的二级原因分析` : `“${activePrimaryCauseRow?.key || "当前一级原因"}”的对象分布`}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">
                          {rightView === "原因排行" ? "中间区域展开当前一级原因下的二级原因，右侧同步展示当前选中二级原因详情。" : "查看当前一级原因在不同分析对象上的分布表现。"}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {rightViewOptions.map((item) => (
                          <MetricPill key={item} active={item === rightView} label={rightViewLabelMap[item]} onClick={() => setRightView(item)} />
                        ))}
                      </div>
                    </div>

                    {rightView === "原因排行" ? (
                      !secondaryRows.length ? (
                        <EmptyState text="当前一级原因下暂无可展示的二级原因。" />
                      ) : (
                        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
                          <div className="rounded-[20px] bg-slate-50 px-4 py-4">
                            <div className="mb-3 flex items-center justify-between gap-3 text-xs text-slate-500">
                              <div>按退款单量展示当前一级原因下的二级原因</div>
                              <div className="rounded-full bg-white px-3 py-1 text-slate-600">当前一级原因：{activePrimaryCauseRow?.key || "未选择"}</div>
                            </div>
                            <div className="h-[292px]">
                              <ResponsiveContainer>
                                <BarChart data={secondaryRows} layout="vertical" margin={{ left: 8, right: 12, top: 8, bottom: 8 }}>
                                  <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" horizontal={false} />
                                  <XAxis type="number" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: "#334155" }} axisLine={false} tickLine={false} width={120} />
                                  <Tooltip content={<CustomTooltip />} />
                                  <Bar dataKey="refundOrders" name="退款单量" radius={[10, 10, 10, 10]}>
                                    {secondaryRows.map((row) => <Cell key={row.name} fill={row.name === selectedSecondaryRow?.name ? "#0f172a" : "#cbd5e1"} />)}
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </div>

                          <div className="rounded-[20px] bg-slate-50 px-4 py-4">
                            <div className="text-sm font-medium text-slate-700">二级原因详情</div>
                            <div className="mt-1 text-xs text-slate-500">切换二级原因后，下方分布与明细将同步更新。</div>
                            <div className="mt-4 rounded-[18px] bg-white px-4 py-4 shadow-sm ring-1 ring-slate-100">
                              <div className="text-xs text-slate-500">当前选中二级原因</div>
                              <div className="mt-1 font-medium text-slate-900">{selectedSecondaryRow?.name || "待选择"}</div>
                              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                                <div>
                                  <div className="text-slate-400">当前指标</div>
                                  <div className="mt-1 font-semibold text-slate-900">{selectedSecondaryRow ? formatMetric(getMetricValue(selectedSecondaryRow, metric), metric) : "--"}</div>
                                </div>
                                <div>
                                  <div className="text-slate-400">退款单量</div>
                                  <div className="mt-1 font-semibold text-slate-900">{selectedSecondaryRow ? `${selectedSecondaryRow.refundOrders}单` : "--"}</div>
                                </div>
                                <div>
                                  <div className="text-slate-400">环比变化</div>
                                  <div className={`mt-1 font-semibold ${(selectedSecondaryRow?.wow ?? 0) > 0 ? "text-rose-500" : "text-emerald-600"}`}>
                                    {selectedSecondaryRow ? `${(selectedSecondaryRow.wow ?? 0) > 0 ? "+" : ""}${safeFixed(selectedSecondaryRow.wow)}%` : "--"}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="mt-4 text-xs font-medium text-slate-500">二级原因列表</div>
                            <div className="mt-2 space-y-2">
                              {secondaryRows.map((row) => {
                                const selected = row.name === selectedSecondaryRow?.name;
                                return (
                                  <button
                                    key={row.name}
                                    onClick={() => setSecondaryCause(row.name)}
                                    className={`w-full rounded-[16px] border px-4 py-3 text-left transition ${
                                      selected ? "border-blue-200 bg-white shadow-sm" : "border-transparent bg-white/80 hover:border-slate-200 hover:bg-white"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-3">
                                      <div className="min-w-0">
                                        <div className={`truncate font-medium ${selected ? "text-blue-700" : "text-slate-900"}`}>{row.name}</div>
                                        <div className="mt-1 text-xs text-slate-500">退款单量 {row.refundOrders}单</div>
                                      </div>
                                      <div className="text-right">
                                        <div className="text-sm font-semibold text-slate-900">{formatMetric(getMetricValue(row, metric), metric)}</div>
                                        <div className={`mt-1 text-xs ${(row.wow ?? 0) > 0 ? "text-rose-500" : "text-emerald-600"}`}>{(row.wow ?? 0) > 0 ? "+" : ""}{safeFixed(row.wow)}%</div>
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )
                    ) : (
                      <div className="overflow-hidden rounded-[20px] bg-slate-50 ring-1 ring-slate-100">
                        <div className="grid grid-cols-[180px_repeat(3,minmax(0,1fr))] px-4 py-3 text-xs font-medium text-slate-500">
                          <div>{analysisDimensionConfig.label}</div>
                          {secondaryOptions.map((item) => (
                            <div key={item} className="px-2 text-center">{item}</div>
                          ))}
                        </div>
                        <div>
                          {heatmapMatrix.map((row) => (
                            <div key={row.object} className="grid grid-cols-[180px_repeat(3,minmax(0,1fr))] border-t border-white px-4 py-3 text-sm">
                              <div className="pr-4 font-medium text-slate-900">{row.object}</div>
                              {row.values.map((cell) => {
                                const intensity = clampToColor(cell.refundOrders, maxHeatmapValue);
                                const selected = cell.name === selectedSecondaryRow?.name && row.object === activeObject?.object;
                                return (
                                  <button
                                    key={`${row.object}-${cell.name}`}
                                    onClick={() => {
                                      setSelectedObject(row.object);
                                      setSecondaryCause(cell.name);
                                    }}
                                    className={`mx-2 rounded-[16px] px-3 py-4 text-center transition ${selected ? "ring-2 ring-blue-400" : ""}`}
                                    style={{ backgroundColor: `rgba(37, 99, 235, ${intensity})` }}
                                  >
                                    <div className="text-base font-semibold text-slate-900">{cell.refundOrders}</div>
                                    <div className="mt-1 text-xs text-slate-600">{safeFixed(cell.refundRate)}%</div>
                                  </button>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-white p-5">
                  <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
                    <div>
                      <div className="text-sm text-slate-500">当前二级原因分布与详情</div>
                      <h4 className="mt-1 text-xl font-semibold text-slate-900">{selectedSecondaryRow ? `“${selectedSecondaryRow.name}”的分布与明细` : "当前二级原因分布与详情"}</h4>
                    </div>
                    <div className="flex gap-2">
                      {["问题分布", "具体明细"].map((tab) => (
                        <MetricPill key={tab} active={tab === handoffView} label={tab} onClick={() => setHandoffView(tab)} />
                      ))}
                    </div>
                  </div>

                  {handoffView === "问题分布" ? (
                    <div className="mt-4 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {attributionTabs.map((tab) => (
                          <MetricPill key={tab} active={landingTab === tab} label={attributionTabLabelMap[tab]} onClick={() => setLandingTab(tab)} />
                        ))}
                      </div>
                      <div className="overflow-hidden rounded-[18px] border border-slate-200">
                        <div className="grid grid-cols-[220px_1fr_110px_120px_110px] bg-slate-50 px-4 py-3 text-xs font-medium text-slate-500">
                          <div>{attributionColumnLabelMap[landingTab] || landingTab}</div>
                          <div>占该原因比重</div>
                          <div className="text-right">退款率</div>
                          <div className="text-right">退款单量</div>
                          <div className="text-right">环比变化</div>
                        </div>
                        <div>
                          {attributionRows.map((row) => (
                            <div key={`${landingTab}-${row.name}`} className="grid grid-cols-[220px_1fr_110px_120px_110px] items-center border-t border-slate-100 px-4 py-4 text-sm hover:bg-slate-50">
                              <div>
                                <div className="font-medium text-slate-900">{row.name}</div>
                                <div className="mt-1 text-xs text-slate-500">当前二级原因下的重点分析对象</div>
                              </div>
                              <div className="pr-4">
                                <div className="flex items-center gap-3">
                                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${row.share * 100}%` }} /></div>
                                  <div className="w-12 text-right text-xs text-slate-600">{Math.round(row.share * 100)}%</div>
                                </div>
                              </div>
                              <div className="text-right font-medium text-slate-900">{safeFixed(row.refundRate)}%</div>
                              <div className="text-right text-slate-700">{row.refundOrders}单</div>
                              <div className={`text-right ${(row.wow ?? 0) > 0 ? "text-rose-500" : "text-emerald-600"}`}>{(row.wow ?? 0) > 0 ? "+" : ""}{safeFixed(row.wow)}%</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-4">
                      <div className="flex justify-end">
                        <button onClick={() => setDetailExpanded((prev) => !prev)} className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300">
                          {detailExpanded ? "收起具体明细" : `展开具体明细（${sortedDetailRows.length}条）`}
                        </button>
                      </div>

                      {!detailExpanded ? (
                        <div className="mt-2 text-sm text-slate-500">明细默认折叠，避免打断主分析路径；需要核对订单时再展开。</div>
                      ) : (
                        <div className="mt-4 overflow-hidden rounded-[18px] border border-slate-200 bg-white">
                          <div className="grid grid-cols-[110px_150px_96px_160px_90px_90px_90px_110px_100px_110px] bg-slate-50 text-xs font-medium text-slate-500">
                            {["一级原因", "二级原因", "对象类型", "对象名称", "订单量", "退款单量", "退款率", "退款金额", "环比变化", "查看详情"].map((col) => <div key={col} className="px-3 py-3">{col}</div>)}
                          </div>
                          <div className="max-h-[340px] overflow-auto">
                            {sortedDetailRows.length === 0 ? (
                              <EmptyState text="暂无明细数据。" />
                            ) : (
                              sortedDetailRows.map((row, index) => (
                                <div key={`${row.objectName}-${row.secondaryCause}-${index}`} className={`grid grid-cols-[110px_150px_96px_160px_90px_90px_90px_110px_100px_110px] border-t border-slate-100 text-sm ${row.objectName === activeObject?.object ? "bg-slate-50" : "bg-white"}`}>
                                  <div className="px-3 py-3">{row.primaryCause}</div>
                                  <div className="px-3 py-3">{row.secondaryCause}</div>
                                  <div className="px-3 py-3">{row.objectType}</div>
                                  <div className="px-3 py-3 font-medium text-slate-900">{row.objectName}</div>
                                  <div className="px-3 py-3">{row.ordersBase}</div>
                                  <div className="px-3 py-3">{row.refundOrders}</div>
                                  <div className="px-3 py-3">{safeFixed(row.refundRate)}%</div>
                                  <div className="px-3 py-3">¥{row.refundAmount.toLocaleString()}</div>
                                  <div className={`px-3 py-3 ${(row.wow ?? 0) > 0 ? "text-rose-500" : "text-emerald-600"}`}>{(row.wow ?? 0) > 0 ? "+" : ""}{safeFixed(row.wow)}%</div>
                                  <div className="px-3 py-3"><button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:border-slate-300">查看详情</button></div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-6 rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800 shadow-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" />
            <div>建议按这条路径阅读：先找重点对象，再按一级原因进入二级原因，最后查看分布与详情。</div>
          </div>
        </div>
      </div>
    </div>
  );
}
