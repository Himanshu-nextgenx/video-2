import { AbsoluteFill, Img, staticFile } from "remotion";
export const archiveAt = (f: number) =>
  (f >= 750 && f < 1050) || (f >= 10290 && f < 10470);
export function Archive({ frame }: { frame: number }) {
  const paper = frame >= 10290,
    t = frame - (paper ? 10290 : 750);
  const q = (from: number, n = 38) =>
    1 - (1 - Math.min(1, Math.max(0, (t - from) / n))) ** 3;
  const mark = (start: number) => ({
    backgroundImage:
      "linear-gradient(90deg,#f9b069 " +
      q(start, 51) * 100 +
      "%, transparent 0)",
  });
  if (paper) {
    // Native coordinates of the article column in the 2048 px LOC scan.
    const scale = 2.36 + 0.37 * q(58);
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#F6EEDC",
          color: "#171717",
          padding: "115px 160px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 36,
            borderBottom: "3px solid",
            paddingBottom: 23,
          }}
        >
          <b>Urbana Union</b>
          <span>Ohio · 21 July 1869</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 102,
            marginTop: 53,
          }}
        >
          <div
            style={{
              overflow: "hidden",
              height: 622,
              width: 630,
              position: "relative",
              backgroundColor: "#eee6d9",
              transform: "translateX(" + (q(0) - 1) * 820 + "px)",
            }}
          >
            <div
              style={{
                position: "absolute",
                transformOrigin: "0 0",
                transform:
                  "translate(18px," +
                  (14 - 307 * q(58)) +
                  "px) scale(" +
                  scale +
                  ")",
              }}
            >
              <Img
                src={staticFile("urbana.jpg")}
                style={{
                  position: "absolute",
                  left: -1673,
                  top: -449,
                  width: 2048,
                  maxWidth: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 230,
                  left: 2,
                  width: 208 * q(83),
                  height: 23,
                  backgroundColor: "#ffb341",
                  mixBlendMode: "multiply",
                  opacity: 0.68,
                }}
              />
            </div>
          </div>
          <div style={{ width: 795, opacity: q(20) }}>
            <div style={{ fontSize: 33, letterSpacing: 2 }}>
              A HISTORICAL ACCOUNT
            </div>
            <div
              style={{
                fontFamily: "Georgia",
                fontSize: 65,
                lineHeight: 1.24,
                marginTop: 40,
              }}
            >
              “The bracelets on the arms are of{" "}
              <span style={mark(88)}>gold or silver</span> …”
            </div>
            <div style={{ fontSize: 30, marginTop: 80 }}>
              Library of Congress · Chronicling America
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f6eedc",
        color: "#171717",
        padding: "120px 160px",
      }}
    >
      <div
        style={{
          borderTop: "3px solid",
          paddingTop: 27,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 36,
        }}
      >
        <b>World Gold Council</b>
        <span>12 July 2023</span>
      </div>
      <div
        style={{
          marginTop: 85,
          opacity: q(0),
          transform: "translateY(" + (1 - q(0)) * 44 + "px)",
        }}
      >
        <div style={{ fontSize: 38 }}>India gold market series</div>
        <h1 style={{ fontSize: 74, margin: "18px 0 56px" }}>
          Bar and coin demand
        </h1>
        <div
          style={{
            fontFamily: "Georgia",
            fontSize: 64,
            lineHeight: 1.37,
            opacity: q(40),
            width: 1480,
          }}
        >
          “Metals Focus’ field research suggests that some{" "}
          <span style={{ ...mark(83), whiteSpace: "nowrap" }}>40-50%</span> is
          eventually converted into jewellery.”
        </div>
      </div>
      <b
        style={{
          fontSize: 74,
          color: "#933809",
          opacity: q(157),
          transformOrigin: "left",
          transform: "scale(" + (1 + 0.29 * q(157, 60)) + ")",
          marginTop: 52,
        }}
      >
        40–50%
      </b>
      <div
        style={{
          marginTop: "auto",
          fontSize: 31,
          borderTop: "1px solid #aea28c",
          paddingTop: 21,
        }}
      >
        Metals Focus via World Gold Council · India · Estimated share of bar and
        coin demand
      </div>
    </AbsoluteFill>
  );
}
