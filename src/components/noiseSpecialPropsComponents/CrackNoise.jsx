import { useSelector } from "react-redux"
import InputSlider from "../InputSlider"
import InputColor from "../InputColor"
import InputCheck from "../InputCheck"
import { setNoiseScale, setNoiseFineScale, setNoiseWarp, setNoiseWidth, setNoiseFineWidth, setNoiseFineAmount, setNoiseStrength, setNoiseBleed, setNoiseCrackColor, setNoiseBgColor, setNoiseRemoveCol } from '../../features/CrackNoiseParamsSlice'

export default function CrackNoise() {
	const noiseProps = useSelector(state => state.crackNoiseProps)

	return (
		<div className="params-container">
			<InputSlider sliderName='裂纹密度' minVal={1} maxVal={10} defaultInputValue={noiseProps.noiseScale} resetValue={6.4} dispatchFunc={ setNoiseScale } />
			<InputSlider sliderName='细裂纹密度' minVal={2} maxVal={15} defaultInputValue={noiseProps.noiseFineScale} resetValue={14} dispatchFunc={ setNoiseFineScale } />
			<InputSlider sliderName='裂纹弯曲' minVal={0} maxVal={0.8} defaultInputValue={noiseProps.noiseWarp} resetValue={0.35} dispatchFunc={ setNoiseWarp } />
			<InputSlider sliderName='主裂纹宽度' minVal={0.005} maxVal={0.1} defaultInputValue={noiseProps.noiseWidth} resetValue={0.035} dispatchFunc={ setNoiseWidth } />
			<InputSlider sliderName='细裂纹宽度' minVal={0.005} maxVal={0.06} defaultInputValue={noiseProps.noiseFineWidth} resetValue={0.018} dispatchFunc={ setNoiseFineWidth } />
			<InputSlider sliderName='细裂纹强度' minVal={0} maxVal={1} defaultInputValue={noiseProps.noiseFineAmount} resetValue={0.6} dispatchFunc={ setNoiseFineAmount } />
			<InputSlider sliderName='裂纹浓度' minVal={0} maxVal={1} defaultInputValue={noiseProps.noiseStrength} resetValue={1} dispatchFunc={ setNoiseStrength } />
			<InputSlider sliderName='晕染强度' minVal={0} maxVal={0.3} defaultInputValue={noiseProps.noiseBleed} resetValue={0.045} dispatchFunc={ setNoiseBleed } />
			<InputColor colorName='裂纹颜色' defaultColorIn={noiseProps.noiseCrackColor} resetColor='#000000' dispatchFunc={ setNoiseCrackColor } />
			<InputColor colorName='背景颜色' defaultColorIn={noiseProps.noiseBgColor} resetColor='#FFFFFF' dispatchFunc={ setNoiseBgColor } />
			<InputCheck checkName='黑白模式' checkDefaultIn={noiseProps.noiseRemoveCol} dispatchFunc={ setNoiseRemoveCol } />
		</div>
	)
}
