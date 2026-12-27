import { AbsoluteFill, Html5Video, OffthreadVideo, Sequence, staticFile, useRemotionEnvironment } from "remotion";
import clips from "../../assets/footage.json";
export const clipAt = (frame: number) =>
  clips.find((c) => frame >= c.from * 30 && frame < (c.from + c.length) * 30);
export function Footage({ offset }: { offset: number }) {
  // Decode MP4s via FFmpeg on Linux workers, independent of browser codecs.
  const Video = useRemotionEnvironment().isRendering ? OffthreadVideo : Html5Video;
  return (
    <>
      {clips.map((clip) => (
        <Sequence
          key={clip.id}
          from={clip.from * 30 - offset}
          durationInFrames={clip.length * 30}
          name={clip.subject}
          premountFor={15}
        >
          <AbsoluteFill data-clip={clip.id} style={{ backgroundColor: "#12100c" }}>
            <Video
              muted
              pauseWhenBuffering
              src={staticFile("footage/" + clip.id + ".mp4")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition:
                  clip.id === 9346247
                    ? "50% 27%"
                    : clip.id === 8844368
                      ? "50% 65%"
                      : "center",
                filter: "contrast(1.035) saturate(.96)",
              }}
            />
          </AbsoluteFill>
        </Sequence>
      ))}
    </>
  );
}
