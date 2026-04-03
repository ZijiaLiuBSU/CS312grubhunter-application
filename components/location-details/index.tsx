import { LocationType } from "../../models/location";
import styles from "./index.module.css";

type Props = {
  location: LocationType;
};

const LocationDetails = ({ location }: Props) => {
  return (
    <ul className={styles.root}>
      <li>
        <strong>Name:</strong> {location.name}
      </li>
      <li>
        <strong>Address:</strong> {location.address}
      </li>
      <li>
        <strong>Street:</strong> {location.street}
      </li>
      <li>
        <strong>Zipcode:</strong> {location.zipcode}
      </li>
      <li>
        <strong>Borough:</strong> {location.borough}
      </li>
      <li>
        <strong>Cuisine:</strong> {location.cuisine}
      </li>
      <li>
        <strong>Grade:</strong> {location.grade}
      </li>
    </ul>
  );
};

export { LocationDetails };