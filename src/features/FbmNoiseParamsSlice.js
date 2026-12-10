import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  noiseFbmFreq: 1.5,
  noiseOctaves: 8,
  noiseLacunarity: 2.3,
  noiseGain: 0.6,
  noiseWarp: 1
}

function setReducer(state, action, key){
  state[key] = action.payload
}

export const fbmNoiseParamsSlice = createSlice({
  name: "fbmNoiseParams",
  initialState,
  reducers: {
    setNoiseFbmFreq: (state, action) => setReducer(state, action, "noiseFbmFreq"),
    setNoiseOctaves: (state, action) => setReducer(state, action, "noiseOctaves"),
    setNoiseLacunarity: (state, action) => setReducer(state, action, "noiseLacunarity"),
    setNoiseGain: (state, action) => setReducer(state, action, "noiseGain"),
    setNoiseWarp: (state, action) => setReducer(state, action, "noiseWarp")
  }
})

export const {
  setNoiseFbmFreq,
  setNoiseOctaves,
  setNoiseLacunarity,
  setNoiseGain,
  setNoiseWarp
} = fbmNoiseParamsSlice.actions

export default fbmNoiseParamsSlice.reducer
