import { useLocation, useParams, Link } from "react-router-dom"
import NoiseCommonProps from "./NoiseCommonProps.jsx"
import Sponsor from "./Sponsor.jsx"
import noiseListInformations from '../../public/mySQL/noiseList.json'
import { useState, useEffect, useCallback } from "react"
import { useSelector } from "react-redux"
import { saveAs } from 'file-saver'

import MainCanvas from "./MainCanvas.jsx"
import VertShader from '../../public/glsl/NoiseVertexShader.js'
import { computeExportSize } from '../features/exportAspect.js'
import { acquireDownload, reportDownload } from '../features/downloadTracker.js'

import SampleNoiseAB from './noiseSpecialPropsComponents/SampleNoiseAB.jsx'
import VoronoiWaterNoise from './noiseSpecialPropsComponents/VoronoiWaterNoise.jsx'
import TileableWaterNoise from './noiseSpecialPropsComponents/TileableWaterNoise.jsx'
import CausticsWaterNoise from './noiseSpecialPropsComponents/CausticsWaterNoise.jsx'
import GlareWaterNoise from './noiseSpecialPropsComponents/GlareWaterNoise.jsx'
import ForkedWaterNoise from './noiseSpecialPropsComponents/ForkedWaterNoise.jsx'
import RainWaterNoise from './noiseSpecialPropsComponents/RainWaterNoise.jsx'
import SmokeNoise from './noiseSpecialPropsComponents/SmokeNoise.jsx'
import HoneycompNoiseB from './noiseSpecialPropsComponents/HoneycompNoiseB.jsx'
import SilkNoise from './noiseSpecialPropsComponents/SilkNoise.jsx'
import GridNoise from './noiseSpecialPropsComponents/GridNoise.jsx'
import VoroNoise from './noiseSpecialPropsComponents/VoroNoise.jsx'
import CellNoiseA from './noiseSpecialPropsComponents/CellNoiseA.jsx'
import CellNoiseB from './noiseSpecialPropsComponents/CellNoiseB.jsx'
import CellNoiseC from './noiseSpecialPropsComponents/CellNoiseC.jsx'
import BandingGradientsNoise from './noiseSpecialPropsComponents/BandingGradientsNoise.jsx'
import SquircleColorNoise from './noiseSpecialPropsComponents/SquircleColorNoise.jsx'
import CircleNoiseA from './noiseSpecialPropsComponents/CircleNoiseA.jsx'
import CircleNoiseB from './noiseSpecialPropsComponents/CircleNoiseB.jsx'
import CircleNoiseC from './noiseSpecialPropsComponents/CircleNoiseC.jsx'
import IsovaluesNoise from './noiseSpecialPropsComponents/IsovaluesNoise.jsx'
import KnitNoiseA from './noiseSpecialPropsComponents/KnitNoiseA.jsx'
import KnitNoiseB from './noiseSpecialPropsComponents/KnitNoiseB.jsx'
import KnitNoiseC from './noiseSpecialPropsComponents/KnitNoiseC.jsx'
import KnitNoiseD from './noiseSpecialPropsComponents/KnitNoiseD.jsx'
import KnitNoiseE from './noiseSpecialPropsComponents/KnitNoiseE.jsx'
import KnitNoiseF from './noiseSpecialPropsComponents/KnitNoiseF.jsx'
import FireNoiseA from './noiseSpecialPropsComponents/FireNoiseA.jsx'
import FireNoiseB from './noiseSpecialPropsComponents/FireNoiseB.jsx'
import FireNoiseC from './noiseSpecialPropsComponents/FireNoiseC.jsx'
import EtherNoiseA from './noiseSpecialPropsComponents/EtherNoiseA.jsx'
import EtherNoiseB from './noiseSpecialPropsComponents/EtherNoiseB.jsx'
import EtherNoiseC from './noiseSpecialPropsComponents/EtherNoiseC.jsx'
import Taiji from './noiseSpecialPropsComponents/Taiji.jsx'
import Eye from './noiseSpecialPropsComponents/Eye.jsx'
import BrushNoiseA from './noiseSpecialPropsComponents/BrushNoiseA.jsx'
import BrushNoiseB from './noiseSpecialPropsComponents/BrushNoiseB.jsx'
import HexNoise from './noiseSpecialPropsComponents/HexNoise.jsx'
import SquaresNoise from './noiseSpecialPropsComponents/SquaresNoise.jsx'
import GyroidNoise from './noiseSpecialPropsComponents/GyroidNoise.jsx'
import HexMazeNoise from './noiseSpecialPropsComponents/HexMazeNoise.jsx'
import FireSmokeNoise from './noiseSpecialPropsComponents/FireSmokeNoise.jsx'
import SatisfyNoise from './noiseSpecialPropsComponents/SatisfyNoise.jsx'
import PetroleumNoise from './noiseSpecialPropsComponents/PetroleumNoise.jsx'
import WorleyNoise from './noiseSpecialPropsComponents/WorleyNoise.jsx'
import HaloVoroNoise from './noiseSpecialPropsComponents/HaloVoroNoise.jsx'
import CloudTunnelNoise from './noiseSpecialPropsComponents/CloudTunnelNoise.jsx'
import FbmColorNoise from './noiseSpecialPropsComponents/FbmColorNoise.jsx'
import DashLineNoise from './noiseSpecialPropsComponents/DashLineNoise.jsx'
import CausticChromaNoise from './noiseSpecialPropsComponents/CausticChromaNoise.jsx'
import BoomSmokeNoise from './noiseSpecialPropsComponents/BoomSmokeNoise.jsx'
import SynthwaveNoise from './noiseSpecialPropsComponents/SynthwaveNoise.jsx'
import CloudSkyNoise from './noiseSpecialPropsComponents/CloudSkyNoise.jsx'
import LavaNoise from './noiseSpecialPropsComponents/LavaNoise.jsx'
import SphereNoise from './noiseSpecialPropsComponents/SphereNoise.jsx'
import ParticleNoise from './noiseSpecialPropsComponents/ParticleNoise.jsx'
import BalatroNoise from './noiseSpecialPropsComponents/BalatroNoise.jsx'
import HexTerminalNoise from './noiseSpecialPropsComponents/HexTerminalNoise.jsx'
import RuneRainNoise from './noiseSpecialPropsComponents/RuneRainNoise.jsx'
import MountainSunsetNoise from './noiseSpecialPropsComponents/MountainSunsetNoise.jsx'
import LightningNoise from './noiseSpecialPropsComponents/LightningNoise.jsx'
import LiquidWarpNoise from './noiseSpecialPropsComponents/LiquidWarpNoise.jsx'
import DynamismNoise from './noiseSpecialPropsComponents/DynamismNoise.jsx'
import DomainWarpNoise from './noiseSpecialPropsComponents/DomainWarpNoise.jsx'
import TrabeculumNoise from './noiseSpecialPropsComponents/TrabeculumNoise.jsx'
import StarGlowNoise from './noiseSpecialPropsComponents/StarGlowNoise.jsx'
import GaborNoise from './noiseSpecialPropsComponents/GaborNoise.jsx'
import GalacticCloudNoise from './noiseSpecialPropsComponents/GalacticCloudNoise.jsx'
import WorleyEdgeNoise from './noiseSpecialPropsComponents/WorleyEdgeNoise.jsx'
import LineNoise from './noiseSpecialPropsComponents/LineNoise.jsx'
import WarpedNoise from './noiseSpecialPropsComponents/WarpedNoise.jsx'
import WaveLineNoise from './noiseSpecialPropsComponents/WaveLineNoise.jsx'
import MarchingSquaresNoise from './noiseSpecialPropsComponents/MarchingSquaresNoise.jsx'
import IsoLineNoise from './noiseSpecialPropsComponents/IsoLineNoise.jsx'
import Rotating3DNoise from './noiseSpecialPropsComponents/Rotating3DNoise.jsx'
import FbmNoise from './noiseSpecialPropsComponents/FbmNoise.jsx'
import PaletteWaveNoise from './noiseSpecialPropsComponents/PaletteWaveNoise.jsx'
import SplatNoise from './noiseSpecialPropsComponents/SplatNoise.jsx'
import CrackNoise from './noiseSpecialPropsComponents/CrackNoise.jsx'
import DissolveNoise from './noiseSpecialPropsComponents/DissolveNoise.jsx'


export function SpecialComponentChoose({ noiseName }) {
  switch (noiseName) {
    case "voronoiWaterNoise":
      return <VoronoiWaterNoise />
    case "sampleNoiseAB":
      return <SampleNoiseAB />
    case "tileableWaterNoise":
      return <TileableWaterNoise />
    case "causticsWaterNoise":
      return <CausticsWaterNoise />
    case "glareWaterNoise":
      return <GlareWaterNoise />
    case "forkedWaterNoise":
      return <ForkedWaterNoise />
    case "rainWaterNoise":
      return <RainWaterNoise />
    case "smokeNoise":
      return <SmokeNoise />
    case "honeycompNoiseB":
      return <HoneycompNoiseB />
    case "silkNoise":
      return <SilkNoise />
    case "gridNoise":
      return <GridNoise />
    case "voroNoise":
      return <VoroNoise />
    case "cellNoiseA":
      return <CellNoiseA />
    case "cellNoiseB":
      return <CellNoiseB />
    case "cellNoiseC":
      return <CellNoiseC />
    case "bandingGradientsNoise":
      return <BandingGradientsNoise />
    case "squircleColorNoise":
      return <SquircleColorNoise />
    case "circleNoiseA":
      return <CircleNoiseA />
    case "circleNoiseB":
      return <CircleNoiseB />
    case "circleNoiseC":
      return <CircleNoiseC />
    case "isovaluesNoise":
      return <IsovaluesNoise />
    case "knitNoiseA":
      return <KnitNoiseA />
    case "knitNoiseB":
      return <KnitNoiseB />
    case "knitNoiseC":
      return <KnitNoiseC />
    case "knitNoiseD":
      return <KnitNoiseD />
    case "knitNoiseE":
      return <KnitNoiseE />
    case "knitNoiseF":
      return <KnitNoiseF />
    case "fireNoiseA":
      return <FireNoiseA />
    case "fireNoiseB":
      return <FireNoiseB />
    case "fireNoiseC":
      return <FireNoiseC />
    case "etherNoiseA":
      return <EtherNoiseA />
    case "etherNoiseB":
      return <EtherNoiseB />
    case "etherNoiseC":
      return <EtherNoiseC />
    case "taiji":
      return <Taiji />
    case "eye":
      return <Eye />
    case "brushNoiseA":
      return <BrushNoiseA />
    case "brushNoiseB":
      return <BrushNoiseB />
    case "hexNoise":
      return <HexNoise />
    case "squaresNoise":
      return <SquaresNoise />
    case "gyroidNoise":
      return <GyroidNoise />
    case "hexMazeNoise":
      return <HexMazeNoise />
    case "fireSmokeNoise":
      return <FireSmokeNoise />
    case "satisfyNoise":
      return <SatisfyNoise />
    case "petroleumNoise":
      return <PetroleumNoise />
    case "worleyNoise":
      return <WorleyNoise />
    case "haloVoroNoise":
      return <HaloVoroNoise />
    case "cloudTunnelNoise":
      return <CloudTunnelNoise />
    case "fbmColorNoise":
      return <FbmColorNoise />
    case "dashLineNoise":
      return <DashLineNoise />
    case "causticChromaNoise":
      return <CausticChromaNoise />
    case "boomSmokeNoise":
      return <BoomSmokeNoise />
    case "synthwaveNoise":
      return <SynthwaveNoise />
    case "cloudSkyNoise":
      return <CloudSkyNoise />
    case "lavaNoise":
      return <LavaNoise />
    case "sphereNoise":
      return <SphereNoise />
    case "particleNoise":
      return <ParticleNoise />
    case "balatroNoise":
      return <BalatroNoise />
    case "hexTerminalNoise":
      return <HexTerminalNoise />
    case "runeRainNoise":
      return <RuneRainNoise />
    case "mountainSunsetNoise":
      return <MountainSunsetNoise />
    case "lightningNoise":
      return <LightningNoise />
    case "liquidWarpNoise":
      return <LiquidWarpNoise />
    case "dynamismNoise":
      return <DynamismNoise />
    case "domainWarpNoise":
      return <DomainWarpNoise />
    case "trabeculumNoise":
      return <TrabeculumNoise />
    case "starGlowNoise":
      return <StarGlowNoise />
    case "gaborNoise":
      return <GaborNoise />
    case "galacticCloudNoise":
      return <GalacticCloudNoise />
    case "worleyEdgeNoise":
      return <WorleyEdgeNoise />
    case "lineNoise":
      return <LineNoise />
    case "warpedNoise":
      return <WarpedNoise />
    case "waveLineNoise":
      return <WaveLineNoise />
    case "marchingSquaresNoise":
      return <MarchingSquaresNoise />
    case "isoLineNoise":
      return <IsoLineNoise />
    case "rotating3DNoise":
      return <Rotating3DNoise />
    case "fbmNoise":
      return <FbmNoise />
    case "paletteWaveNoise":
      return <PaletteWaveNoise />
    case "splatNoise":
      return <SplatNoise />
    case "crackNoise":
      return <CrackNoise />
    case "dissolveNoise":
      return <DissolveNoise />
    default:
      return (<div className="params-container">此Noise无特性参数</div>)
  }
}

export default function NoiseDetail() {
  const location = useLocation()
  const { name } = useParams()
  // 直接输入URL/刷新/收藏时 location.state 为 undefined，回退用路由 :name 参数反查
  const noiseName = location.state?.noiseName ?? name
  const noiseInfo = noiseListInformations.find(item => item.routeHref === `noiseDetail/${noiseName}`)
  const id = location.state?.id ?? noiseInfo?.id
  // 未找到时的提示框尺寸与画布一致，占据画布位置
  const noiseCommonProps = useSelector(state => state.noiseCommonProps)
  const notFoundSize = computeExportSize(noiseCommonProps.downLoadSize, noiseCommonProps.exportAspect)

  const [fragmentShader, setFragmentShader] = useState()
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchShader = async () => {
      setIsLoading(true);
      try {
        const info = noiseListInformations.find(item => item.id === id)
        if (!info) { setNotFound(true); return }
        const response = await fetch(info.FragmentShaderPath)
        const text = await response.text()
        const startIndex = text.indexOf('`') + 1
      const endIndex = text.lastIndexOf('`')
        setFragmentShader(text.substring(startIndex, endIndex))
      } catch (error) {
        console.error('Failed to fetch shader:', error)
        // 处理错误，例如显示错误提示
      } finally {
        setIsLoading(false)
      }
    }

    fetchShader();
  }, [id, noiseName])

  // 处理下载图片的逻辑
  const [clicked, setClicked] = useState(0)
  function clickDownloadImg() {
    if (!acquireDownload('downloadImage')) return
    setClicked(clicked + 1)
    reportDownload(`${noiseName}.png`)
  }

  // 处理下载GLSL源码的逻辑
  function clickDownloadGlsl() {
    if (!fragmentShader) return
    if (!acquireDownload('downloadGlsl')) return
    // file-saver 传字符串会当作URL处理，必须用 Blob 才能下载源码本身
    saveAs(new Blob([fragmentShader], { type: 'text/plain;charset=utf-8' }), `${noiseName}.glsl`)
    reportDownload(`${noiseName}.glsl`)
  }

  // 视频下载处理逻辑
  const [videoDownload, setVideoDownload] = useState(false)
  const [frameCount, setFrameCount] = useState(0)
  const [isPacking, setIsPacking] = useState(false)
  const handleFrameCountChange = useCallback(count => setFrameCount(count), [])
  const handlePackingChange = useCallback(packing => setIsPacking(packing), [])
  const handleCapReached = useCallback(() => {
    setVideoDownload(false)
    setIsPacking(true)
  }, [])
  function handleDownloadVideo() {
    if (videoDownload) {
      // 停止收集，FileSave 收到 videoDownload=false 后统一打包。
      // 停止操作不做冷却，避免用户无法立即结束导出。
      setVideoDownload(false)
      setIsPacking(true)
    } else {
      // 开始记录
      if (!acquireDownload('downloadFrames')) return
      setVideoDownload(true)
      setFrameCount(0)
      setIsPacking(false)
      reportDownload(`${noiseName}_序列帧.zip`)
    }
  }


  return (
    <>
      <SpecialComponentChoose noiseName={noiseName} />

      <NoiseCommonProps />

      <div className="params-container" style={{ textAlign: 'center' }}>
        <button id="btnReSize" style={{ marginLeft: '50px', marginRight: '70px' }} onClick={handleDownloadVideo} disabled={isPacking}>{videoDownload ? '停止并打包下载' : (isPacking ? '正在打包...' : '开始下载序列帧')}</button>
        <button id="btnReSize" onClick={clickDownloadGlsl} disabled={!fragmentShader}>下载GLSL</button>
        <button id="btnReSize" style={{ marginLeft: '70px', marginRight: '50px' }} onClick={clickDownloadImg}>下载图片</button>
      </div>
      {videoDownload && <div className="params-container" style={{ textAlign: 'center' }}>已准备 {frameCount} 张</div>}
      {isPacking && <div className="params-container" style={{ textAlign: 'center' }}>正在打包 {frameCount} 张...</div>}

      <Sponsor />

      {isLoading ? <div>Loading...</div> :
        notFound ? <div className="noise-not-found" style={{ width: notFoundSize.width / 2, height: notFoundSize.height / 2 }}>未找到该噪波，请返回<Link to="/" className="back-home">首页</Link></div> :
          <MainCanvas
            VertShader={`${VertShader}`} FragShader={`${fragmentShader}`} noiseName={noiseName}
            clickedImg={clicked} videoDownload={videoDownload}
            onFrameCountChange={handleFrameCountChange} onPackingChange={handlePackingChange} onCapReached={handleCapReached}
          />}
    </>
  )
}