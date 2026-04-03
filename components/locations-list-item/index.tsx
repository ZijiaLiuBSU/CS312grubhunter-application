import Link from "next/link";
import { LocationType } from "../../models/location";
import styles from "./index.module.css";

type Props = {
  location: LocationType;
};

const LocationsListItem = ({ location }: Props) => {
  return (
    <li className={styles.root}>
      <Link href={`/location/${location.location_id}`}>
        <h2 className={styles.name}>{location.name}</h2>
        <p className={styles.meta}>
          {location.cuisine} | {location.borough}
        </p>
      </Link>
    </li>
  );
};

export { LocationsListItem };