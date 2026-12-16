import React from "react";
import { Composition, registerRoot } from "remotion";
import { Nalanda01Dawn } from "./scenes/nalanda/Nalanda01Dawn";
import { Nalanda02Dawn25D } from "./scenes/nalanda/Nalanda02Dawn25D";
import { NalandaGhibli } from "./scenes/NalandaGhibli";

const NalandaRoot: React.FC = () => {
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
        id="NalandaGhibli"
        component={NalandaGhibli}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(NalandaRoot);
