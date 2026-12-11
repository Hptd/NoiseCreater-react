import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  noiseContrast: 1.9,
  noiseOctaves: 5,
  noiseSeed: 0
}

function setReducer(state, action, key){
  state[key] = action.payload
}

export const dissolveNoiseParamsSlice = createSlice({
  name: "dissolveNoiseParams",
  initialState,
  reducers: {
    setNoiseContrast: (state, action) => setReducer(state, action, "noiseContrast"),
    setNoiseOctaves: (state, action) => setReducer(state, action, "noiseOctaves"),
    setNoiseSeed: (state, action) => setReducer(state, action, "noiseSeed")
  }
})

export const {
  setNoiseContrast,
  setNoiseOctaves,
  setNoiseSeed
} = dissolveNoiseParamsSlice.actions

export default dissolveNoiseParamsSlice.reducer
