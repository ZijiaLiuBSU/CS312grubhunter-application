import { LocationType } from "../../models/location";
import { LocationsListItem } from "../locations-list-item";
import styles from "./index.module.css";

type Props = {
  locations: LocationType[];
};

const LocationsList = ({ locations }: Props) => {
  return (
    <ul className={styles.root}>
      {locations.map((location) => (
        <LocationsListItem
          key={location.location_id}
          location={location}
        />
      ))}
    </ul>
  );
};

export { LocationsList };