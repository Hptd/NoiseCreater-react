import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  noiseScale: 1,
  noiseSize: 1,
  noiseProb: 0.5,
  noiseSpike: 1,
  noiseBleed: 1,
  noiseSeed: 0,
  noiseStarCount: 3,
  noiseStarSize: 1,
  noiseColor1: "#16324F",
  noiseColor2: "#3E8E7E",
  noiseColor3: "#C93A2E",
  noiseColor4: "#E8B04B",
  noiseBgColor: "#F2F0E9",
  noiseRemoveCol: false
}

function setReducer(state, action, key){
  state[key] = action.payload
}

export const splatNoiseParamsSlice = createSlice({
  name: "splatNoiseParams",
  initialState,
  reducers: {
    setNoiseScale: (state, action) => setReducer(state, action, "noiseScale"),
    setNoiseSize: (state, action) => setReducer(state, action, "noiseSize"),
    setNoiseProb: (state, action) => setReducer(state, action, "noiseProb"),
    setNoiseSpike: (state, action) => setReducer(state, action, "noiseSpike"),
    setNoiseBleed: (state, action) => setReducer(state, action, "noiseBleed"),
    setNoiseSeed: (state, action) => setReducer(state, action, "noiseSeed"),
    setNoiseStarCount: (state, action) => setReducer(state, action, "noiseStarCount"),
    setNoiseStarSize: (state, action) => setReducer(state, action, "noiseStarSize"),
    setNoiseColor1: (state, action) => setReducer(state, action, "noiseColor1"),
    setNoiseColor2: (state, action) => setReducer(state, action, "noiseColor2"),
    setNoiseColor3: (state, action) => setReducer(state, action, "noiseColor3"),
    setNoiseColor4: (state, action) => setReducer(state, action, "noiseColor4"),
    setNoiseBgColor: (state, action) => setReducer(state, action, "noiseBgColor"),
    setNoiseRemoveCol: (state, action) => setReducer(state, action, "noiseRemoveCol")
  }
})

export const {
  setNoiseScale,
  setNoiseSize,
  setNoiseProb,
  setNoiseSpike,
  setNoiseBleed,
  setNoiseSeed,
  setNoiseStarCount,
  setNoiseStarSize,
  setNoiseColor1,
  setNoiseColor2,
  setNoiseColor3,
  setNoiseColor4,
  setNoiseBgColor,
  setNoiseRemoveCol
} = splatNoiseParamsSlice.actions

export default splatNoiseParamsSlice.reducer
