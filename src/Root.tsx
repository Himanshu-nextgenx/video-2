import { Composition } from "remotion";
import beats from "../edit/beats.json";
import { Film, defaults } from "./compositions/Film";
export function Root() {
  return (
    <>
      <Composition
        id="Opening-30s"
        component={Film}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={900}
        defaultProps={{ ...defaults, chapter: 1 }}
      />
      {Array.from({ length: 9 }, (_, chapter) => (
        <Composition
          key={chapter}
          id={chapter ? "Chapter-" + chapter : "Gold"}
          component={Film}
          width={1920}
          height={1080}
          fps={30}
          durationInFrames={beats.reduce(
            (n, b) =>
              n +
              (!chapter || Number(b.id[0]) === chapter
                ? b.endFrame - b.startFrame
                : 0),
            0,
          )}
          defaultProps={{ ...defaults, chapter }}
        />
      ))}
    </>
  );
}
