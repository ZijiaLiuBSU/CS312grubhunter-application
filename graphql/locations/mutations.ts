import { updateWishlist } from "../../services/locationService";

type WishlistArgs = {
  user_id: string;
  location_id: string;
};

const mutationResolvers = {
  addWishlist: async (
    parent: unknown,
    args: WishlistArgs,
    context: unknown
  ) => {
    return await updateWishlist(args.user_id, args.location_id, "add");
  },

  removeWishlist: async (
    parent: unknown,
    args: WishlistArgs,
    context: unknown
  ) => {
    return await updateWishlist(args.user_id, args.location_id, "remove");
  },
};

export { mutationResolvers };