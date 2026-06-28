import mongoose from 'mongoose';

const favoriteCitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    cityName: {
      type: String,
      required: [true, 'Please add a city name'],
      trim: true,
    },
    lat: {
      type: Number,
    },
    lon: {
      type: Number,
    },
    country: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate favorite city for same user
favoriteCitySchema.index({ user: 1, cityName: 1 }, { unique: true });

const FavoriteCity = mongoose.models.FavoriteCity || mongoose.model('FavoriteCity', favoriteCitySchema);
export default FavoriteCity;
