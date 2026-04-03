import Head from "next/head";
import { GetStaticProps } from "next";
import connectDatabase from "../middleware/database";
import { findAllLocations } from "../services/locationService";
import { LocationType } from "../models/location";
import { LocationsList } from "../components/locations-list";

type Props = {
  locations: string;
};

const HomePage = ({ locations }: Props) => {
  const parsedLocations: LocationType[] = JSON.parse(locations);
  const pageTitle = "Grubhunter";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="Browse all Grubhunter locations"
        />
      </Head>
      <LocationsList locations={parsedLocations} />
    </>
  );
};

const getStaticProps: GetStaticProps = async () => {
  await connectDatabase();
  const locations = await findAllLocations();

  return {
    props: {
      locations: JSON.stringify(locations),
    },
  };
};

export { getStaticProps };
export default HomePage;