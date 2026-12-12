import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { AncientIndianCity } from "./scenes/ancient-city/AncientIndianCity";
import { AncientIndianCityMiniature } from "./scenes/ancient-city/AncientIndianCityMiniature";
import { NalandaGhibli } from "./scenes/NalandaGhibli";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NalandaGhibli"
        component={NalandaGhibli}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AncientIndianCity"
        component={AncientIndianCity}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AncientIndianCityMiniature"
        component={AncientIndianCityMiniature}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <MyComposition />
    </>
  );
};
