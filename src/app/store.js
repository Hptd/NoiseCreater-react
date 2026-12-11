import { configureStore } from "@reduxjs/toolkit"
import { noiseCommonParams } from "../features/NoiseCommonParamsSlice"
import { voronoiWaterNoiseParamsSlice } from "../features/VoronoiWaterNoiseParamsSlice"
import { sampleNoiseAParamsSlice } from '../features/SampleNoiseABParamsSlice'
import { tileableWaterNoiseParamsSlice } from '../features/TileableWaterNoiseParamsSlice'
import { causticsWaterNoiseParamsSlice } from '../features/CausticsWaterNoiseParamsSlice'
import { glareWaterNoiseParamsSlice } from "../features/GlareWaterNoiseParamsSlice"
import { forkedWaterNoiseParamsSlice } from "../features/ForkedWaterNoiseParamsSlice"
import { rainWaterNoiseParamsSlice } from "../features/RainWaterNoiseParamsSlice"
import { smokeNoiseParamsSlice } from "../features/SmokeNoiseParamsSlice"
import { honeycompNoiseBParamsSlice } from "../features/HoneycompNoiseBParamsSlice"
import { silkNoiseParamsSlice } from "../features/SilkNoiseParamsSlice"
import { gridNoiseParamsSlice } from "../features/GridNoiseParamsSlice"
import { voroNoiseParamsSlice } from "../features/VoroNoiseParamsSlice"
import { cellNoiseAParamsSlice } from "../features/CellNoiseAParamsSlice"
import { cellNoiseBParamsSlice } from "../features/CellNoiseBParamsSlice"
import { cellNoiseCParamsSlice } from "../features/CellNoiseCParamsSlice"
import { bandingGradientsNoiseParamsSlice } from "../features/BandingGradientsNoiseParamsSlice"
import { squircleColorNoiseParamsSlice } from "../features/SquircleColorNoiseParamsSlice"
import { circleNoiseAParamsSlice } from "../features/CircleNoiseAParamsSlice"
import { circleNoiseBParamsSlice } from "../features/CircleNoiseBParamsSlice"
import { circleNoiseCParamsSlice } from "../features/CircleNoiseCParamsSlice"
import { isovaluesNoiseParamsSlice } from "../features/IsovaluesNoiseParamsSlice"
import { knitNoiseAParamsSlice } from "../features/KnitNoiseAParamsSlice"
import { knitNoiseBParamsSlice } from "../features/KnitNoiseBParamsSlice"
import { knitNoiseCParamsSlice } from "../features/KnitNoiseCParamsSlice"
import { knitNoiseDParamsSlice } from "../features/KnitNoiseDParamsSlice"
import { knitNoiseEParamsSlice } from "../features/KnitNoiseEParamsSlice"
import { knitNoiseFParamsSlice } from "../features/KnitNoiseFParamsSlice"
import { fireNoiseAParamsSlice } from "../features/FireNoiseAParamsSlice"
import { fireNoiseBParamsSlice } from "../features/FireNoiseBParamsSlice"
import { fireNoiseCParamsSlice } from "../features/FireNoiseCParamsSlice"
import { etherNoiseAParamsSlice } from "../features/EtherNoiseAParamsSlice"
import { etherNoiseBParamsSlice } from "../features/EtherNoiseBParamsSlice"
import { etherNoiseCParamsSlice } from "../features/EtherNoiseCParamsSlice"
import { taijiParamsSlice } from "../features/TaijiParamsSlice"
import { eyeParamsSlice } from "../features/EyeParamsSlice"
import { brushNoiseAParamsSlice } from "../features/BrushNoiseAParamsSlice"
import { brushNoiseBParamsSlice } from "../features/BrushNoiseBParamsSlice"
import { hexNoiseParamsSlice } from "../features/HexNoiseParamsSlice"
import { squaresNoiseParamsSlice } from "../features/SquaresNoiseParamsSlice"
import { gyroidNoiseParamsSlice } from "../features/GyroidNoiseParamsSlice"
import { hexMazeNoiseParamsSlice } from "../features/HexMazeNoiseParamsSlice"
import { fireSmokeNoiseParamsSlice } from "../features/FireSmokeNoiseParamsSlice"
import { satisfyNoiseParamsSlice } from "../features/SatisfyNoiseParamsSlice"
import { petroleumNoiseParamsSlice } from "../features/PetroleumNoiseParamsSlice"
import { worleyNoiseParamsSlice } from "../features/WorleyNoiseParamsSlice"
import { haloVoroNoiseParamsSlice } from "../features/HaloVoroNoiseParamsSlice"
import { cloudTunnelNoiseParamsSlice } from "../features/CloudTunnelNoiseParamsSlice"
import { fbmColorNoiseParamsSlice } from "../features/FbmColorNoiseParamsSlice"
import { dashLineNoiseParamsSlice } from "../features/DashLineNoiseParamsSlice"
import { causticChromaNoiseParamsSlice } from "../features/CausticChromaNoiseParamsSlice"
import { boomSmokeNoiseParamsSlice } from "../features/BoomSmokeNoiseParamsSlice"
import { synthwaveNoiseParamsSlice } from "../features/SynthwaveNoiseParamsSlice"
import { cloudSkyNoiseParamsSlice } from "../features/CloudSkyNoiseParamsSlice"
import { lavaNoiseParamsSlice } from "../features/LavaNoiseParamsSlice"
import { sphereNoiseParamsSlice } from "../features/SphereNoiseParamsSlice"
import { particleNoiseParamsSlice } from "../features/ParticleNoiseParamsSlice"
import { balatroNoiseParamsSlice } from "../features/BalatroNoiseParamsSlice"
import { hexTerminalNoiseParamsSlice } from "../features/HexTerminalNoiseParamsSlice"
import { runeRainNoiseParamsSlice } from "../features/RuneRainNoiseParamsSlice"
import { mountainSunsetNoiseParamsSlice } from "../features/MountainSunsetNoiseParamsSlice"
import { lightningNoiseParamsSlice } from "../features/LightningNoiseParamsSlice"
import { liquidWarpNoiseParamsSlice } from "../features/LiquidWarpNoiseParamsSlice"
import { dynamismNoiseParamsSlice } from "../features/DynamismNoiseParamsSlice"
import { domainWarpNoiseParamsSlice } from "../features/DomainWarpNoiseParamsSlice"
import { trabeculumNoiseParamsSlice } from "../features/TrabeculumNoiseParamsSlice"
import { starGlowNoiseParamsSlice } from "../features/StarGlowNoiseParamsSlice"
import { gaborNoiseParamsSlice } from "../features/GaborNoiseParamsSlice"
import { galacticCloudNoiseParamsSlice } from "../features/GalacticCloudNoiseParamsSlice"
import { worleyEdgeNoiseParamsSlice } from "../features/WorleyEdgeNoiseParamsSlice"
import { lineNoiseParamsSlice } from "../features/LineNoiseParamsSlice"
import { warpedNoiseParamsSlice } from "../features/WarpedNoiseParamsSlice"
import { waveLineNoiseParamsSlice } from "../features/WaveLineNoiseParamsSlice"
import { marchingSquaresNoiseParamsSlice } from "../features/MarchingSquaresNoiseParamsSlice"
import { isoLineNoiseParamsSlice } from "../features/IsoLineNoiseParamsSlice"
import { rotating3DNoiseParamsSlice } from "../features/Rotating3DNoiseParamsSlice"
import { fbmNoiseParamsSlice } from "../features/FbmNoiseParamsSlice"
import { paletteWaveNoiseParamsSlice } from "../features/PaletteWaveNoiseParamsSlice"
import { splatNoiseParamsSlice } from "../features/SplatNoiseParamsSlice"
import { crackNoiseParamsSlice } from "../features/CrackNoiseParamsSlice"
import { dissolveNoiseParamsSlice } from "../features/DissolveNoiseParamsSlice"

export const store = configureStore({
  reducer: {
    noiseCommonProps: noiseCommonParams.reducer,
    voronoiWaterNoiseProps: voronoiWaterNoiseParamsSlice.reducer,
    sampleNoiseABProps: sampleNoiseAParamsSlice.reducer,
    tileableWaterNoiseProps: tileableWaterNoiseParamsSlice.reducer,
    causticsWaterNoiseProps: causticsWaterNoiseParamsSlice.reducer,
    glareWaterNoiseProps: glareWaterNoiseParamsSlice.reducer,
    forkedWaterNoiseProps: forkedWaterNoiseParamsSlice.reducer,
    rainWaterNoiseProps: rainWaterNoiseParamsSlice.reducer,
    smokeNoiseProps: smokeNoiseParamsSlice.reducer,
    honeycompNoiseBProps: honeycompNoiseBParamsSlice.reducer,
    silkNoiseProps: silkNoiseParamsSlice.reducer,
    gridNoiseProps: gridNoiseParamsSlice.reducer,
    voroNoiseProps: voroNoiseParamsSlice.reducer,
    cellNoiseAProps: cellNoiseAParamsSlice.reducer,
    cellNoiseBProps: cellNoiseBParamsSlice.reducer,
    cellNoiseCProps: cellNoiseCParamsSlice.reducer,
    bandingGradientsNoiseProps: bandingGradientsNoiseParamsSlice.reducer,
    squircleColorNoiseProps: squircleColorNoiseParamsSlice.reducer,
    circleNoiseAProps: circleNoiseAParamsSlice.reducer,
    circleNoiseBProps: circleNoiseBParamsSlice.reducer,
    circleNoiseCProps: circleNoiseCParamsSlice.reducer,
    isovaluesNoiseProps: isovaluesNoiseParamsSlice.reducer,
    knitNoiseAProps: knitNoiseAParamsSlice.reducer,
    knitNoiseBProps: knitNoiseBParamsSlice.reducer,
    knitNoiseCProps: knitNoiseCParamsSlice.reducer,
    knitNoiseDProps: knitNoiseDParamsSlice.reducer,
    knitNoiseEProps: knitNoiseEParamsSlice.reducer,
    knitNoiseFProps: knitNoiseFParamsSlice.reducer,
    fireNoiseAProps: fireNoiseAParamsSlice.reducer,
    fireNoiseBProps: fireNoiseBParamsSlice.reducer,
    fireNoiseCProps: fireNoiseCParamsSlice.reducer,
    etherNoiseAProps: etherNoiseAParamsSlice.reducer,
    etherNoiseBProps: etherNoiseBParamsSlice.reducer,
    etherNoiseCProps: etherNoiseCParamsSlice.reducer,
    taijiProps: taijiParamsSlice.reducer,
    eyeProps: eyeParamsSlice.reducer,
    brushNoiseAProps: brushNoiseAParamsSlice.reducer,
    brushNoiseBProps: brushNoiseBParamsSlice.reducer,
    hexNoiseProps: hexNoiseParamsSlice.reducer,
    squaresNoiseProps: squaresNoiseParamsSlice.reducer,
    gyroidNoiseProps: gyroidNoiseParamsSlice.reducer,
    hexMazeNoiseProps: hexMazeNoiseParamsSlice.reducer,
    fireSmokeNoiseProps: fireSmokeNoiseParamsSlice.reducer,
    satisfyNoiseProps: satisfyNoiseParamsSlice.reducer,
    petroleumNoiseProps: petroleumNoiseParamsSlice.reducer,
    worleyNoiseProps: worleyNoiseParamsSlice.reducer,
    haloVoroNoiseProps: haloVoroNoiseParamsSlice.reducer,
    cloudTunnelNoiseProps: cloudTunnelNoiseParamsSlice.reducer,
    fbmColorNoiseProps: fbmColorNoiseParamsSlice.reducer,
    dashLineNoiseProps: dashLineNoiseParamsSlice.reducer,
    causticChromaNoiseProps: causticChromaNoiseParamsSlice.reducer,
    boomSmokeNoiseProps: boomSmokeNoiseParamsSlice.reducer,
    synthwaveNoiseProps: synthwaveNoiseParamsSlice.reducer,
    cloudSkyNoiseProps: cloudSkyNoiseParamsSlice.reducer,
    lavaNoiseProps: lavaNoiseParamsSlice.reducer,
    sphereNoiseProps: sphereNoiseParamsSlice.reducer,
    particleNoiseProps: particleNoiseParamsSlice.reducer,
    balatroNoiseProps: balatroNoiseParamsSlice.reducer,
    hexTerminalNoiseProps: hexTerminalNoiseParamsSlice.reducer,
    runeRainNoiseProps: runeRainNoiseParamsSlice.reducer,
    mountainSunsetNoiseProps: mountainSunsetNoiseParamsSlice.reducer,
    lightningNoiseProps: lightningNoiseParamsSlice.reducer,
    liquidWarpNoiseProps: liquidWarpNoiseParamsSlice.reducer,
    dynamismNoiseProps: dynamismNoiseParamsSlice.reducer,
    domainWarpNoiseProps: domainWarpNoiseParamsSlice.reducer,
    trabeculumNoiseProps: trabeculumNoiseParamsSlice.reducer,
    starGlowNoiseProps: starGlowNoiseParamsSlice.reducer,
    gaborNoiseProps: gaborNoiseParamsSlice.reducer,
    galacticCloudNoiseProps: galacticCloudNoiseParamsSlice.reducer,
    worleyEdgeNoiseProps: worleyEdgeNoiseParamsSlice.reducer,
    lineNoiseProps: lineNoiseParamsSlice.reducer,
    warpedNoiseProps: warpedNoiseParamsSlice.reducer,
    waveLineNoiseProps: waveLineNoiseParamsSlice.reducer,
    marchingSquaresNoiseProps: marchingSquaresNoiseParamsSlice.reducer,
    isoLineNoiseProps: isoLineNoiseParamsSlice.reducer,
    rotating3DNoiseProps: rotating3DNoiseParamsSlice.reducer,
    fbmNoiseProps: fbmNoiseParamsSlice.reducer,
    paletteWaveNoiseProps: paletteWaveNoiseParamsSlice.reducer,
    splatNoiseProps: splatNoiseParamsSlice.reducer,
    crackNoiseProps: crackNoiseParamsSlice.reducer,
    dissolveNoiseProps: dissolveNoiseParamsSlice.reducer,
  }
})