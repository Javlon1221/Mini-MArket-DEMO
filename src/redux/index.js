import { configureStore } from '@reduxjs/toolkit';
import wishlistReducer from './features/wishlist.slice';

const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['wishlist/addToWishlist', 'wishlist/removeFromWishlist', 'wishlist/clearWishlist'],
        ignoredPaths: ['wishlist.items']
      }
    })
});

export default store;
