import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  url: String,

  key: String,

});

export default mongoose.model("Media", mediaSchema);
