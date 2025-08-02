import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Асинхронные действия (thunks)
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      // Здесь будет реальный API-запрос на сервер
      // Для примера имитируем запрос:
      return new Promise((resolve) => {
        setTimeout(() => {
          // Проверка демо-учетных данных
          if (credentials.email === 'user@example.com' && credentials.password === 'password') {
            resolve({
              user: {
                id: '1',
                email: credentials.email,
                name: 'Демо пользователь',
              },
              token: 'demo-jwt-token',
            });
          } else {
            resolve(rejectWithValue({ message: 'Неверный email или пароль' }));
          }
        }, 800);
      });
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      // Здесь будет реальный API-запрос на сервер
      // Для примера имитируем запрос:
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            user: {
              id: '2',
              email: userData.email,
              name: `${userData.firstName} ${userData.lastName}`,
            },
            token: 'demo-register-token',
          });
        }, 800);
      });
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      // Здесь может быть запрос к API для выхода, если необходимо
      // Для примера просто возвращаем успешный результат
      return { success: true };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Начальное состояние
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// Создание слайса
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCredentials: (state, { payload }) => {
      state.user = payload.user;
      state.token = payload.token;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    // Login cases
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.user = payload.user;
        state.token = payload.token;
        state.isAuthenticated = true;
        // Сохраняем в localStorage для сохранения сессии
        localStorage.setItem('token', payload.token);
        localStorage.setItem('user', JSON.stringify(payload.user));
      })
      .addCase(loginUser.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message || 'Ошибка входа';
      });

    // Register cases
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.user = payload.user;
        state.token = payload.token;
        state.isAuthenticated = true;
        // Сохраняем в localStorage для сохранения сессии
        localStorage.setItem('token', payload.token);
        localStorage.setItem('user', JSON.stringify(payload.user));
      })
      .addCase(registerUser.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message || 'Ошибка регистрации';
      });

    // Logout cases
    builder
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        // Удаляем данные из localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      });
  },
});

export const { clearError, setCredentials } = authSlice.actions;

export default authSlice.reducer;

// Селекторы
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error; 