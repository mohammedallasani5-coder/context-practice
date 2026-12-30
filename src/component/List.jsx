import { places } from "../data";
import Place from "./Place";
import { SizeContext } from "../Context";
function List() {
  return (
    <ul>
      {places.map((place) => (
          <li key={place.id}>
          <Place place={place} />
          </li>
      ))}
    </ul>
  );
}

export default List;
