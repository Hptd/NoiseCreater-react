import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  noiseScale: 6.4,
  noiseFineScale: 14,
  noiseWarp: 0.35,
  noiseWidth: 0.035,
  noiseFineWidth: 0.018,
  noiseFineAmount: 0.6,
  noiseStrength: 1,
  noiseBleed: 0.045,
  noiseCrackColor: "#000000",
  noiseBgColor: "#FFFFFF",
  noiseRemoveCol: false
}

function setReducer(state, action, key){
  state[key] = action.payload
}

export const crackNoiseParamsSlice = createSlice({
  name: "crackNoiseParams",
  initialState,
  reducers: {
    setNoiseScale: (state, action) => setReducer(state, action, "noiseScale"),
    setNoiseFineScale: (state, action) => setReducer(state, action, "noiseFineScale"),
    setNoiseWarp: (state, action) => setReducer(state, action, "noiseWarp"),
    setNoiseWidth: (state, action) => setReducer(state, action, "noiseWidth"),
    setNoiseFineWidth: (state, action) => setReducer(state, action, "noiseFineWidth"),
    setNoiseFineAmount: (state, action) => setReducer(state, action, "noiseFineAmount"),
    setNoiseStrength: (state, action) => setReducer(state, action, "noiseStrength"),
    setNoiseBleed: (state, action) => setReducer(state, action, "noiseBleed"),
    setNoiseCrackColor: (state, action) => setReducer(state, action, "noiseCrackColor"),
    setNoiseBgColor: (state, action) => setReducer(state, action, "noiseBgColor"),
    setNoiseRemoveCol: (state, action) => setReducer(state, action, "noiseRemoveCol")
  }
})

export const {
  setNoiseScale,
  setNoiseFineScale,
  setNoiseWarp,
  setNoiseWidth,
  setNoiseFineWidth,
  setNoiseFineAmount,
  setNoiseStrength,
  setNoiseBleed,
  setNoiseCrackColor,
  setNoiseBgColor,
  setNoiseRemoveCol
} = crackNoiseParamsSlice.actions

export default crackNoiseParamsSlice.reducer
