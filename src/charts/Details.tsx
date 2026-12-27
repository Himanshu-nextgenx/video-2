import { Img, staticFile, AbsoluteFill } from "remotion";
import type { Time } from "../components/Stage";
const orange = "#E46D26";
export function Catalogue({ time }: { time: Time }) {
  if (time.id !== "5.02" || time.step >= 2) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f6eedc",
        color: "#171717",
        display: "grid",
        gridTemplateColumns: "680px 1fr",
        gap: 95,
        padding: "172px 160px",
      }}
    >
      <Img
        style={{ width: 680, alignSelf: "center" }}
        src={staticFile("archer.jpg")}
      />
      <div
        style={{ alignSelf: "center", borderTop: "3px solid", paddingTop: 38 }}
      >
        <div style={{ fontSize: 32, letterSpacing: 3 }}>
          THE MET / ASIAN ART
        </div>
        <h1
          style={{
            fontFamily: "Georgia",
            fontWeight: 400,
            fontSize: 71,
            lineHeight: 1.08,
            marginBottom: 48,
          }}
        >
          Gold Coin Showing King Chandragupta II as an Archer
        </h1>
        <div style={{ opacity: time.p(1), fontSize: 42 }}>
          India · Gupta period
          <br />
          c. 376–414 CE
        </div>
        <div style={{ fontSize: 30, marginTop: 61 }}>
          The Metropolitan Museum of Art · 1990.319.2
          <br />
          Gift of Barbara Stoller-Miller, 1990 · Public domain
        </div>
      </div>
    </AbsoluteFill>
  );
}
export function Details({ time }: { time: Time }) {
  const { id, p, on } = time;
  if (["2.06", "2.07", "2.08"].includes(id))
    return (
      <div
        style={{
          display: "flex",
          gap: 68,
          alignItems: "center",
          marginTop: 44,
        }}
      >
        <svg width={740} height={290} viewBox="0 0 740 290">
          {Array.from({ length: 44 }, (_, i) => {
            const x = (i % 11) * 66,
              y = Math.floor(i / 11) * 72;
            return (
              <g
                key={i}
                transform={"translate(" + x + "," + y + ")"}
                opacity={p(id === "2.06" ? 2 : 0, 23, i * 0.72)}
              >
                <path
                  d="M4 26 L29 6 L54 26 V59 H4 Z"
                  fill={id === "2.08" ? "#163c36" : "#cfaf7c"}
                />
                <path d="M22 59 V37 H36 V59" fill="#f6eedc" />
              </g>
            );
          })}
        </svg>
        <div
          style={{
            width: 700,
            borderLeft: "6px solid " + orange,
            paddingLeft: 50,
            fontSize: 39,
            lineHeight: 1.45,
            opacity: p(id === "2.06" ? 3 : 1),
          }}
        >
          {id === "2.08"
            ? "The motive question covered people who bought jewellery."
            : id === "2.07"
              ? "Sample size across the household survey"
              : "IGPC–PRICE household survey"}
          <br />
          <span style={{ fontSize: 30 }}>
            Annual Report 2023–24 · Chapter 4
          </span>
        </div>
      </div>
    );
  if (id === "6.04")
    return (
      <div style={{ marginTop: 40 }}>
        <div
          style={{
            width: 1520,
            height: 124,
            backgroundColor: "#353731",
            transform: "scaleY(" + (1 - 0.58 * p(0)) + ")",
            transformOrigin: "left center",
          }}
        >
          <div
            style={{ backgroundColor: "#b77a17", width: "91.6%", height: "100%" }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            opacity: p(1),
          }}
        >
          <span>Gold · 91.6%</span>
          <span>Other metals · 8.4%</span>
        </div>
        <div style={{ marginTop: 48, opacity: p(3), fontSize: 34 }}>
          Example at exactly 916 fineness · Actual assay may differ
        </div>
      </div>
    );
  if (id === "6.05")
    return (
      <div style={{ marginTop: 36, opacity: p(1) }}>
        {[
          "Bangle     /     Net precious-metal weight     10 g",
          "Purity     /     22K916",
          "Hallmarking charge     /     INR 45",
        ].map((x, i) => (
          <div
            key={x}
            style={{
              padding: "24px 18px",
              borderBottom: "1px solid #978b72",
              backgroundImage:
                "linear-gradient(90deg,#f5c898 " +
                (i === 2 ? 0 : p(i + 2) * 100) +
                "%,transparent 0)",
            }}
          >
            {x}
          </div>
        ))}
      </div>
    );
  if (id === "6.08")
    return (
      <div
        style={{
          marginTop: 50,
          borderLeft: "7px solid " + orange,
          paddingLeft: 45,
          width: 1210,
          lineHeight: 1.4,
          opacity: p(3),
        }}
      >
        The valuation uses the gold content at its applicable purity. Stones and
        making charges are excluded.
      </div>
    );
  if (id === "6.09")
    return (
      <div style={{ display: "flex", marginTop: 76, gap: 25, opacity: p(1) }}>
        {["Repayment date", "Default", "Notice", "Possible auction"].map(
          (label, i) => (
            <div
              key={label}
              style={{
                borderTop: "5px solid " + (i === 0 ? orange : "#292a27"),
                paddingTop: 20,
                width: 367,
                opacity: i === 0 ? p(2) : p(3, 18, 9 * (i - 1)),
                fontSize: 38,
              }}
            >
              {label}
            </div>
          ),
        )}
      </div>
    );
  if (id === "7.03")
    return (
      <div style={{ marginTop: 15 }}>
        {[
          ["India · Jan–Sep", "2025", "2026"],
          ["Total demand · t", "506.4", "443.9"],
          ["Value · INR billion", "4,816.5", "6,667.2"],
        ].map((row, i) => (
          <div
            key={i}
            style={{
              opacity: p(i + 1),
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr",
              borderTop: "2px solid #292722",
              padding: "33px 22px",
              backgroundColor: i && on(i + 1) ? "#f6d4a6" : "transparent",
            }}
          >
            {row.map((cell) => (
              <b key={cell}>{cell}</b>
            ))}
          </div>
        ))}
      </div>
    );
  if (id === "7.07")
    return (
      <div style={{ marginTop: 74, display: "flex", gap: 86 }}>
        <div
          style={{
            padding: 46,
            backgroundColor: "#fffaf0",
            width: 547,
            opacity: p(1) * (1 - p(2)),
            transform: "rotate(-5deg)",
          }}
        >
          Sample receipt
          <hr />
          Retail purchase
        </div>
        <div
          style={{
            padding: 45,
            borderTop: "4px solid " + orange,
            transform: "translateX(" + -560 * p(3) + "px)",
          }}
        >
          India · Jan–Sep 2026
          <br />
          <b style={{ fontSize: 61 }}>Demand value +38%</b>
          <br />
          Year on year · MCX spot prices
        </div>
      </div>
    );
  if (id === "8.01")
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #292722",
          marginTop: 53,
          paddingTop: 20,
          opacity: p(3),
        }}
      >
        <span>Start of November</span>
        <span style={{ opacity: p(4) }}>End of November</span>
      </div>
    );
  return null;
}
