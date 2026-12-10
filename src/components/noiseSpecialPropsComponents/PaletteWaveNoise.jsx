import { useSelector } from "react-redux"
import InputSlider from "../InputSlider"
import InputColor from "../InputColor"
import InputCheck from "../InputCheck"
import { setNoiseSpeed, setNoiseFreq, setNoiseOctaves, setNoiseEdge, setNoiseColor1, setNoiseColor2, setNoiseColor3, setNoiseColor4, setNoiseBgColor, setNoiseRemoveCol } from '../../features/PaletteWaveNoiseParamsSlice'

export default function PaletteWaveNoise() {
	const noiseProps = useSelector(state => state.paletteWaveNoiseProps)

	return (
		<div className="params-container">
			<InputSlider sliderName='动画速度' minVal={0} maxVal={5} defaultInputValue={noiseProps.noiseSpeed} resetValue={1} dispatchFunc={ setNoiseSpeed } />
			<InputSlider sliderName='噪波细节频率' minVal={1} maxVal={30} defaultInputValue={noiseProps.noiseFreq} resetValue={10} dispatchFunc={ setNoiseFreq } />
			<InputSlider sliderName='噪波层数' minVal={0} maxVal={8} defaultInputValue={noiseProps.noiseOctaves} resetValue={4} dispatchFunc={ setNoiseOctaves } />
			<InputSlider sliderName='描边宽度' minVal={0.001} maxVal={0.1} defaultInputValue={noiseProps.noiseEdge} resetValue={0.01} dispatchFunc={ setNoiseEdge } />
			<InputColor colorName='色阶-1' defaultColorIn={noiseProps.noiseColor1} resetColor='#D91A00' dispatchFunc={ setNoiseColor1 } />
			<InputColor colorName='色阶-2' defaultColorIn={noiseProps.noiseColor2} resetColor='#E64D1A' dispatchFunc={ setNoiseColor2 } />
			<InputColor colorName='色阶-3' defaultColorIn={noiseProps.noiseColor3} resetColor='#E68033' dispatchFunc={ setNoiseColor3 } />
			<InputColor colorName='色阶-4' defaultColorIn={noiseProps.noiseColor4} resetColor='#E6E64D' dispatchFunc={ setNoiseColor4 } />
			<InputColor colorName='背景颜色' defaultColorIn={noiseProps.noiseBgColor} resetColor='#808080' dispatchFunc={ setNoiseBgColor } />
			<InputCheck checkName='黑白模式' checkDefaultIn={noiseProps.noiseRemoveCol} dispatchFunc={ setNoiseRemoveCol } />
		</div>
	)
}
