import Head from "next/head";
import { GetServerSideProps } from "next";
import connectDatabase from "../../middleware/database";
import { findLocationById } from "../../services/locationService";
import { LocationType } from "../../models/location";
import { LocationDetails } from "../../components/location-details";

type Props = {
  location: string | null;
};

const LocationPage = ({ location }: Props) => {
  if (!location) {
    return <p>Location not found.</p>;
  }

  const parsedLocation: LocationType = JSON.parse(location);

  return (
    <>
      <Head>
        <title>{parsedLocation.name}</title>
        <meta
          name="description"
          content={`Details for ${parsedLocation.name}`}
        />
      </Head>
      <LocationDetails location={parsedLocation} />
    </>
  );
};

const getServerSideProps: GetServerSideProps = async (context) => {
  await connectDatabase();

  const locationId = context.params?.locationId;

  if (typeof locationId !== "string") {
    return {
      props: {
        location: null,
      },
    };
  }

  const location = await findLocationById(locationId);

  return {
    props: {
      location: location ? JSON.stringify(location) : null,
    },
  };
};

export { getServerSideProps };
export default LocationPage;