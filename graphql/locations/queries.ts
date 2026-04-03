import {
  findAllLocations,
  findLocationsById,
  findOnUserWishlist,
} from "../../services/locationService";

const queryResolvers = {
  allLocations: async () => {
    return await findAllLocations();
  },

  locationsById: async (
    parent: unknown,
    args: { location_ids: string[] }
  ) => {
    return await findLocationsById(args.location_ids);
  },

  onUserWishlist: async (
    parent: unknown,
    args: { user_id: string }
  ) => {
    return await findOnUserWishlist(args.user_id);
  },
};

export { queryResolvers };