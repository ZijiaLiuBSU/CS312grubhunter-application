import { Schema, model, models } from "mongoose";

export type LocationType = {
  _id?: string;
  location_id: string;
  name: string;
  address: string;
  street: string;
  zipcode: string;
  borough: string;
  cuisine: string;
  grade: string;
  on_wishlist: string[];
};

const locationSchema = new Schema<LocationType>(
  {
    location_id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    street: {
      type: String,
      required: true,
    },
    zipcode: {
      type: String,
      required: true,
    },
    borough: {
      type: String,
      required: true,
    },
    cuisine: {
      type: String,
      required: true,
    },
    grade: {
      type: String,
      required: true,
    },
    on_wishlist: {
      type: [String],
      default: [],
    },
  },
  {
    collection: "locations",
  }
);

const Location = models.Location || model<LocationType>("Location", locationSchema);

export default Location;