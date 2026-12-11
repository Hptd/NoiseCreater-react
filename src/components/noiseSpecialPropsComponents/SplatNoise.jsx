import { useSelector } from "react-redux"
import InputSlider from "../InputSlider"
import InputColor from "../InputColor"
import InputCheck from "../InputCheck"
import { setNoiseScale, setNoiseSize, setNoiseProb, setNoiseSpike, setNoiseBleed, setNoiseSeed, setNoiseStarCount, setNoiseStarSize, setNoiseColor1, setNoiseColor2, setNoiseColor3, setNoiseColor4, setNoiseBgColor, setNoiseRemoveCol } from '../../features/SplatNoiseParamsSlice'

export default function SplatNoise() {
	const noiseProps = useSelector(state => state.splatNoiseProps)

	return (
		<div className="params-container">
			<InputSlider sliderName='墨点密度' minVal={0.3} maxVal={3} defaultInputValue={noiseProps.noiseScale} resetValue={1} dispatchFunc={ setNoiseScale } />
			<InputSlider sliderName='墨点大小' minVal={0.3} maxVal={2} defaultInputValue={noiseProps.noiseSize} resetValue={1} dispatchFunc={ setNoiseSize } />
			<InputSlider sliderName='墨点概率' minVal={0.1} maxVal={1} defaultInputValue={noiseProps.noiseProb} resetValue={0.5} dispatchFunc={ setNoiseProb } />
			<InputSlider sliderName='形状扰动' minVal={0} maxVal={2} defaultInputValue={noiseProps.noiseSpike} resetValue={1} dispatchFunc={ setNoiseSpike } />
			<InputSlider sliderName='晕染强度' minVal={0} maxVal={2} defaultInputValue={noiseProps.noiseBleed} resetValue={1} dispatchFunc={ setNoiseBleed } />
			<InputSlider sliderName='随机种子' minVal={0} maxVal={100} defaultInputValue={noiseProps.noiseSeed} resetValue={0} dispatchFunc={ setNoiseSeed } />
			<InputSlider sliderName='小星数量' minVal={0} maxVal={10} defaultInputValue={noiseProps.noiseStarCount} resetValue={3} dispatchFunc={ setNoiseStarCount } />
			<InputSlider sliderName='小星大小' minVal={0.2} maxVal={2} defaultInputValue={noiseProps.noiseStarSize} resetValue={1} dispatchFunc={ setNoiseStarSize } />
			<InputColor colorName='墨水色-1' defaultColorIn={noiseProps.noiseColor1} resetColor='#16324F' dispatchFunc={ setNoiseColor1 } />
			<InputColor colorName='墨水色-2' defaultColorIn={noiseProps.noiseColor2} resetColor='#3E8E7E' dispatchFunc={ setNoiseColor2 } />
			<InputColor colorName='墨水色-3' defaultColorIn={noiseProps.noiseColor3} resetColor='#C93A2E' dispatchFunc={ setNoiseColor3 } />
			<InputColor colorName='墨水色-4' defaultColorIn={noiseProps.noiseColor4} resetColor='#E8B04B' dispatchFunc={ setNoiseColor4 } />
			<InputColor colorName='背景颜色' defaultColorIn={noiseProps.noiseBgColor} resetColor='#F2F0E9' dispatchFunc={ setNoiseBgColor } />
			<InputCheck checkName='黑白模式' checkDefaultIn={noiseProps.noiseRemoveCol} dispatchFunc={ setNoiseRemoveCol } />
		</div>
	)
}
