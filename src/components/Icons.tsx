import React, { useEffect, useRef } from "react";
import { useMap } from "react-map-gl";

export type MapIconProps = Partial<Stretch> & {
  id: string;
  url: string;
  width: number;
  height: number;
  style: string;
};

export type Stretch = {
  stretchX: [number, number][];
  stretchY: [number, number][];
  content: [number, number, number, number];
};

export const MapIcon = ({ width, height, ...props }: MapIconProps) => {
  const scale = window.devicePixelRatio;
  const imageRef = useRef(new Image(width * scale, height * scale));
  const { current: map } = useMap();

  const addToMap = () => {
    if (
      imageRef.current.complete &&
      imageRef.current.naturalWidth > 0 &&
      !map?.hasImage(props.id)
    ) {
      map?.addImage(props.id, imageRef.current, {
        pixelRatio: scale,
        stretchX: props.stretchX,
        stretchY: props.stretchY,
        content: props.content,
      });
    }
  };

  useEffect(() => {
    const img = imageRef.current;
    img.onload = () => {
      addToMap();
    };
    img.src = props.url;

    const handleMissingImage = (e: { id: string }) => {
      if (e.id === props.id) {
        addToMap();
      }
    };
    map?.on("styleimagemissing", handleMissingImage);

    return () => {
      map?.off("styleimagemissing", handleMissingImage);
      if (map?.hasImage(props.id)) {
        map.removeImage(props.id);
      }
    };
  }, []);
  return <></>;
};
