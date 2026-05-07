import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    cafeName: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: ["Cafe", "Study Spot", "Coffee Shop", "Coworking Space"],
      default: "Cafe",
    },

    placeId: {
      type: String,
    },

    amenities: {
      wifi: { type: Boolean, default: false },
      quiet: { type: Boolean, default: false },
      outlets: { type: Boolean, default: false },
      outdoorSeating: { type: Boolean, default: false },
      petFriendly: { type: Boolean, default: false },
      goodCoffee: { type: Boolean, default: false },
    },

    reviews: [
    {
      text: {
        type: String,
        required: true,
        trim: true,
      },
      rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
      },
      createdBy: {
        type: String,
        required: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  
    createdBy: {
      type: String, // or ObjectId later if you want real user refs
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Item ||
  mongoose.model("Item", itemSchema);