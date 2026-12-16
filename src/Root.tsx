import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { AncientIndianCity } from "./scenes/ancient-city/AncientIndianCity";
import { AncientIndianCityMiniature } from "./scenes/ancient-city/AncientIndianCityMiniature";
import { NalandaGhibli } from "./scenes/NalandaGhibli";
import { Nalanda3D } from "./scenes/Nalanda3D";
import { Nalanda01Dawn } from "./scenes/nalanda/Nalanda01Dawn";
import { Nalanda02Dawn25D } from "./scenes/nalanda/Nalanda02Dawn25D";
import { MGMSilverLobby } from "./scenes/MGMSilverLobby";
import { Starkeeper10s } from "./scenes/starkeeper/Starkeeper10s";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Nalanda01Dawn"
        component={Nalanda01Dawn}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Nalanda02Dawn25D"
        component={Nalanda02Dawn25D}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Starkeeper10s"
        component={Starkeeper10s}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ showSubtitles: true }}
      />
      <Composition
        id="MGMSilverLobby"
        component={MGMSilverLobby}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Nalanda3D"
        component={Nalanda3D}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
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
