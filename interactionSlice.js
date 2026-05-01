import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const logInteraction = createAsyncThunk(
  'interaction/log',
  async (data) => {
    const response = await axios.post(`${API_URL}/log`, data);
    return response.data;
  }
);

export const fetchInteractions = createAsyncThunk(
  'interaction/fetchAll',
  async () => {
    const response = await axios.get(`${API_URL}/interactions`);
    return response.data;
  }
);

export const sendChatMessage = createAsyncThunk(
  'interaction/chat',
  async (message) => {
    const response = await axios.post(`${API_URL}/chat`, { message });
    return response.data;
  }
);

const interactionSlice = createSlice({
  name: 'interaction',
  initialState: {
    interactions: [],
    chatMessages: [],
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    addChatMessage: (state, action) => {
      state.chatMessages.push(action.payload);
    },
    clearSuccess: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logInteraction.pending, (state) => {
        state.loading = true;
      })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.interactions.push(action.payload);
        state.successMessage = 'Interaction logged successfully!';
      })
      .addCase(logInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.interactions = action.payload;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.chatMessages.push({
          role: 'assistant',
          content: action.payload.response,
        });
      });
  },
});

export const { addChatMessage, clearSuccess } = interactionSlice.actions;

export default interactionSlice.reducer;