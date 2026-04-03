import Location, { LocationType } from "../models/location";

const findAllLocations = async (): Promise<LocationType[]> => {
  const locations = await Location.find({}).lean();
  return locations as LocationType[];
};

const findLocationsById = async (location_ids: string[]): Promise<LocationType[]> => {
  const locations = await Location.find({
    location_id: { $in: location_ids },
  }).lean();

  return locations as LocationType[];
};

const findLocationById = async (location_id: string): Promise<LocationType | null> => {
  const location = await Location.findOne({ location_id }).lean();
  return location as LocationType | null;
};

const findOnUserWishlist = async (user_id: string): Promise<LocationType[]> => {
  const locations = await Location.find({
    on_wishlist: user_id,
  }).lean();

  return locations as LocationType[];
};

const updateWishlist = async (
  user_id: string,
  location_id: string,
  action: "add" | "remove"
): Promise<LocationType | null> => {
  let updatedLocation = null;

  if (action === "add") {
    updatedLocation = await Location.findOneAndUpdate(
      { location_id },
      { $addToSet: { on_wishlist: user_id } },
      { new: true }
    ).lean();
  }

  if (action === "remove") {
    updatedLocation = await Location.findOneAndUpdate(
      { location_id },
      { $pull: { on_wishlist: user_id } },
      { new: true }
    ).lean();
  }

  return updatedLocation as LocationType | null;
};

export {
  findAllLocations,
  findLocationsById,
  findLocationById,
  findOnUserWishlist,
  updateWishlist,
};