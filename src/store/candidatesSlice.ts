import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate } from '../types';

interface CandidatesState {
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
}

const initialState: CandidatesState = {
  candidates: [],
  selectedCandidate: null,
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state: any, action: PayloadAction<Candidate>) => {
      state.candidates.push(action.payload);
    },
    updateCandidate: (state: any, action: PayloadAction<Candidate>) => {
      const index = state.candidates.findIndex((c: any) => c.id === action.payload.id);
      if (index !== -1) {
        state.candidates[index] = action.payload;
      }
    },
    selectCandidate: (state: any, action: PayloadAction<string>) => {
      state.selectedCandidate = state.candidates.find((c: any) => c.id === action.payload) || null;
    },
    clearSelection: (state: any) => {
      state.selectedCandidate = null;
    },
  },
});

export const { addCandidate, updateCandidate, selectCandidate, clearSelection } = candidatesSlice.actions;
export default candidatesSlice.reducer;