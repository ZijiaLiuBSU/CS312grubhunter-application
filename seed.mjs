import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://mongo:27017/grubhunter";

const locationSchema = new mongoose.Schema(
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

const Location =
  mongoose.models.Location || mongoose.model("Location", locationSchema);

const seedLocations = [
  {
    location_id: "1001",
    name: "Sally's Donuts",
    address: "12 Main Ave",
    street: "Main Ave",
    zipcode: "10001",
    borough: "Manhattan",
    cuisine: "Donuts",
    grade: "A",
    on_wishlist: [],
  },
  {
    location_id: "1002",
    name: "Pizza Palace",
    address: "25 Broadway",
    street: "Broadway",
    zipcode: "10002",
    borough: "Manhattan",
    cuisine: "Pizza",
    grade: "A",
    on_wishlist: [],
  },
  {
    location_id: "1003",
    name: "Burger Corner",
    address: "88 King St",
    street: "King St",
    zipcode: "11201",
    borough: "Brooklyn",
    cuisine: "Burgers",
    grade: "B",
    on_wishlist: [],
  },
  {
    location_id: "1004",
    name: "Taco House",
    address: "50 River Rd",
    street: "River Rd",
    zipcode: "10451",
    borough: "Bronx",
    cuisine: "Mexican",
    grade: "A",
    on_wishlist: [],
  },
  {
    location_id: "1005",
    name: "Noodle Garden",
    address: "101 Market St",
    street: "Market St",
    zipcode: "11354",
    borough: "Queens",
    cuisine: "Chinese",
    grade: "A",
    on_wishlist: [],
  },
];

const runSeed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);

    await Location.deleteMany({});
    await Location.insertMany(seedLocations);

    console.log("Seed data inserted successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

runSeed();