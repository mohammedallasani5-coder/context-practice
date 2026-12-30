import { getImageUrl } from "../utils";
import { useContext } from "react";
import { ImagesSizeContext, SizeContext } from "../Context";
function PlaceImage({place}) {
  const imageSize = useContext(ImagesSizeContext);
  return (
    <img
      src={getImageUrl(place)}
      alt={place.name}
      width={imageSize}
      height={imageSize}
    />
  );
}

export default PlaceImage;
