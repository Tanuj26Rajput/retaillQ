import React, { useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import { LineChart, BarChart, PieChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  DatasetComponent,
  TitleComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
echarts.use([
  LineChart,
  BarChart,
  PieChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  DatasetComponent,
  TitleComponent,
  CanvasRenderer,
]);
export const COLORS = [
  "#167d70",
  "#67b5a8",
  "#96c9bd",
  "#f3b56a",
  "#8594ce",
  "#c3d4e8",
];
export const compact = (n) =>
  Math.abs(n) >= 100000
    ? "₹" + (n / 100000).toFixed(1) + "L"
    : Math.abs(n) >= 1000
      ? "₹" + (n / 1000).toFixed(0) + "k"
      : "₹" + n;
export function Chart({ option, height = 275, className = "" }) {
  const ref = useRef(null),
    instance = useRef(null);
  useEffect(() => {
    const e = echarts.init(ref.current, null, { renderer: "canvas" });
    instance.current = e;
    const observer = new ResizeObserver(() => e.resize());
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      e.dispose();
      instance.current = null;
    };
  }, []);
  useEffect(() => {
    instance.current?.setOption(
      {
        animationDuration: 550,
        color: COLORS,
        textStyle: {
          fontFamily: "Inter, Arial, sans-serif",
          fontSize: 12,
          color: "#526461",
        },
        ...option,
      },
      true,
    );
  }, [option]);
  return (
    <div
      ref={ref}
      className={className}
      style={{ height, width: "100%", minWidth: 0 }}
    />
  );
}
const axis = {
  axisLine: { show: false },
  axisTick: { show: false },
  axisLabel: { color: "#758481", fontSize: 12, hideOverlap: true },
};
const grid = { left: 15, right: 18, top: 24, bottom: 15, containLabel: true };
const tip = {
  trigger: "axis",
  backgroundColor: "#fff",
  borderColor: "#dce7e4",
  textStyle: { color: "#173330" },
  extraCssText: "box-shadow:0 6px 22px #153b2818;",
};
export function trend(data, metric = "rev") {
  return {
    tooltip: {
      ...tip,
      valueFormatter: (v) =>
        metric === "rev"
          ? "₹" + Number(v).toLocaleString("en-IN")
          : Number(v).toLocaleString("en-IN"),
    },
    grid,
    xAxis: {
      ...axis,
      type: "category",
      boundaryGap: false,
      data: data.map((v) => v.label),
    },
    yAxis: {
      ...axis,
      type: "value",
      splitNumber: 5,
      splitLine: { lineStyle: { color: "#eef2f0", type: "dashed" } },
      axisLabel: {
        ...axis.axisLabel,
        formatter: metric === "rev" ? compact : undefined,
      },
    },
    series: [
      {
        name: metric === "rev" ? "Revenue" : "Orders",
        type: "line",
        data: data.map((v) => v[metric]),
        smooth: 0.32,
        symbol: "circle",
        symbolSize: 7,
        showSymbol: true,
        lineStyle: { width: 3, color: "#168778" },
        itemStyle: { color: "#168778", borderColor: "#fff", borderWidth: 1 },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "#a2d9cc85" },
              { offset: 1, color: "#effaf744" },
            ],
          },
        },
      },
    ],
  };
}
export function bars(
  data,
  { horizontal = false, metric = "rev", second = null } = {},
) {
  const valueAxis = {
      ...axis,
      type: "value",
      splitLine: { lineStyle: { color: "#edf1f0", type: "dashed" } },
      axisLabel: {
        ...axis.axisLabel,
        formatter: metric === "rev" ? compact : undefined,
      },
    },
    catAxis = {
      ...axis,
      type: "category",
      data: data.map((r) => r.name ?? r.label),
      axisLabel: {
        ...axis.axisLabel,
        width: horizontal ? 135 : 90,
        overflow: "truncate",
      },
    };
  return {
    tooltip: {
      ...tip,
      valueFormatter: (v) =>
        metric === "rev"
          ? "₹" + Number(v).toLocaleString("en-IN")
          : Number(v).toLocaleString("en-IN"),
    },
    grid: { ...grid, top: second ? 38 : 15 },
    legend: second
      ? { top: 0, right: 10, icon: "roundRect", itemWidth: 10, itemHeight: 10 }
      : undefined,
    xAxis: horizontal ? valueAxis : catAxis,
    yAxis: horizontal ? { ...catAxis, inverse: true } : valueAxis,
    series: [
      {
        name:
          metric === "rev"
            ? "Revenue"
            : metric === "orders"
              ? "Orders"
              : "Units",
        type: "bar",
        data: data.map((r) => r[metric]),
        barMaxWidth: horizontal ? 16 : 32,
        itemStyle: {
          borderRadius: horizontal ? [0, 5, 5, 0] : [5, 5, 0, 0],
          color: "#168778",
        },
      },
      ...(second
        ? [
            {
              name: "Previous",
              type: "bar",
              data: second,
              barMaxWidth: 32,
              itemStyle: { color: "#b9d9d2", borderRadius: [5, 5, 0, 0] },
            },
          ]
        : []),
    ],
  };
}
export function donut(data, metric = "rev", center = "", sub = "") {
  return {
    tooltip: {
      trigger: "item",
      formatter: (p) =>
        p.name +
        "<br/>" +
        (metric === "rev" ? "₹" : "") +
        Number(p.value).toLocaleString("en-IN") +
        " (" +
        p.percent +
        "%)",
    },
    title: {
      text: center,
      subtext: sub,
      left: "center",
      top: "39%",
      textStyle: { fontSize: 23, fontWeight: 700, color: "#173330" },
      subtextStyle: { fontSize: 12, color: "#758481" },
    },
    series: [
      {
        type: "pie",
        radius: ["62%", "84%"],
        center: ["50%", "48%"],
        label: { show: false },
        itemStyle: { borderColor: "#fff", borderWidth: 3, borderRadius: 5 },
        data: data.map((r) => ({ name: r.name, value: r[metric] })),
      },
    ],
  };
}
