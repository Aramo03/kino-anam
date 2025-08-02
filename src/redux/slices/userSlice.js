import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Асинхронные действия
export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { rejectWithValue, getState }) => {
    try {
      // Получаем токен из состояния
      const { token } = getState().auth;
      
      if (!token) {
        return rejectWithValue('Нет токена аутентификации');
      }

      // Здесь будет реальный API-запрос на сервер
      // Для примера имитируем запрос:
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            id: '1',
            email: 'user@example.com',
            name: 'Демо пользователь',
            avatar: null,
            bio: 'Профиль пользователя',
            preferences: {
              theme: 'light',
              notifications: true
            }
          });
        }, 800);
      });
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (profileData, { rejectWithValue, getState }) => {
    try {
      // Получаем токен из состояния
      const { token } = getState().auth;
      
      if (!token) {
        return rejectWithValue('Нет токена аутентификации');
      }

      // Здесь будет реальный API-запрос на сервер
      // Для примера имитируем запрос:
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            ...profileData,
            id: '1',
            updatedAt: new Date().toISOString()
          });
        }, 800);
      });
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Начальное состояние
const initialState = {
  profile: null,
  loading: false,
  error: null,
};

// Создание слайса
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
    resetUserState: (state) => {
      state.profile = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Получение профиля
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.profile = payload;
      })
      .addCase(fetchUserProfile.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || 'Ошибка получения профиля';
      });

    // Обновление профиля
    builder
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.profile = payload;
      })
      .addCase(updateUserProfile.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || 'Ошибка обновления профиля';
      });
  },
});

export const { clearUserError, resetUserState } = userSlice.actions;

export default userSlice.reducer;

// Селекторы
export const selectUserProfile = (state) => state.user.profile;
export const selectUserLoading = (state) => state.user.loading;
export const selectUserError = (state) => state.user.error; 