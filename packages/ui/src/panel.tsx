import React from "react";

type PanelProps = {
  title: string;
  children: React.ReactNode;
};

export function Panel({ title, children }: PanelProps) {
  return React.createElement(
    "div",
    {
      style: {
        padding: 20,
        borderRadius: 20,
        backgroundColor: "#fffdf8",
        border: "1px solid #d9d3c3",
        boxShadow: "0 10px 30px rgba(21, 35, 29, 0.08)"
      }
    },
    React.createElement(
      "h2",
      {
        style: {
          marginTop: 0,
          marginBottom: 12,
          color: "#15231d",
          fontSize: 20
        }
      },
      title
    ),
    React.createElement(
      "div",
      {
        style: {
          color: "#405148",
          lineHeight: 1.6
        }
      },
      children
    )
  );
}
