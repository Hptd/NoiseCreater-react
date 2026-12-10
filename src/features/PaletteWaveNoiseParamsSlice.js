import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  noiseSpeed: 1,
  noiseFreq: 10,
  noiseOctaves: 4,
  noiseEdge: 0.01,
  noiseColor1: "#D91A00",
  noiseColor2: "#E64D1A",
  noiseColor3: "#E68033",
  noiseColor4: "#E6E64D",
  noiseBgColor: "#808080",
  noiseRemoveCol: false
}

function setReducer(state, action, key){
  state[key] = action.payload
}

export const paletteWaveNoiseParamsSlice = createSlice({
  name: "paletteWaveNoiseParams",
  initialState,
  reducers: {
    setNoiseSpeed: (state, action) => setReducer(state, action, "noiseSpeed"),
    setNoiseFreq: (state, action) => setReducer(state, action, "noiseFreq"),
    setNoiseOctaves: (state, action) => setReducer(state, action, "noiseOctaves"),
    setNoiseEdge: (state, action) => setReducer(state, action, "noiseEdge"),
    setNoiseColor1: (state, action) => setReducer(state, action, "noiseColor1"),
    setNoiseColor2: (state, action) => setReducer(state, action, "noiseColor2"),
    setNoiseColor3: (state, action) => setReducer(state, action, "noiseColor3"),
    setNoiseColor4: (state, action) => setReducer(state, action, "noiseColor4"),
    setNoiseBgColor: (state, action) => setReducer(state, action, "noiseBgColor"),
    setNoiseRemoveCol: (state, action) => setReducer(state, action, "noiseRemoveCol")
  }
})

export const {
  setNoiseSpeed,
  setNoiseFreq,
  setNoiseOctaves,
  setNoiseEdge,
  setNoiseColor1,
  setNoiseColor2,
  setNoiseColor3,
  setNoiseColor4,
  setNoiseBgColor,
  setNoiseRemoveCol
} = paletteWaveNoiseParamsSlice.actions

export default paletteWaveNoiseParamsSlice.reducer
