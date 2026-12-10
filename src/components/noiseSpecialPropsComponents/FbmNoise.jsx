import { useSelector } from "react-redux"
import InputSlider from "../InputSlider"
import { setNoiseFbmFreq, setNoiseOctaves, setNoiseLacunarity, setNoiseGain, setNoiseWarp } from '../../features/FbmNoiseParamsSlice'

export default function FbmNoise() {
	const noiseProps = useSelector(state => state.fbmNoiseProps)

	return (
		<div className="params-container">
			<InputSlider sliderName='FBM频率' minVal={0} maxVal={8} defaultInputValue={noiseProps.noiseFbmFreq} resetValue={1.5} dispatchFunc={ setNoiseFbmFreq } />
			<InputSlider sliderName='FBM层数' minVal={1} maxVal={12} defaultInputValue={noiseProps.noiseOctaves} resetValue={8} dispatchFunc={ setNoiseOctaves } />
			<InputSlider sliderName='层间频率倍数' minVal={1} maxVal={4} defaultInputValue={noiseProps.noiseLacunarity} resetValue={2.3} dispatchFunc={ setNoiseLacunarity } />
			<InputSlider sliderName='层间振幅衰减' minVal={0} maxVal={1} defaultInputValue={noiseProps.noiseGain} resetValue={0.6} dispatchFunc={ setNoiseGain } />
			<InputSlider sliderName='FBM形变强度' minVal={0} maxVal={10} defaultInputValue={noiseProps.noiseWarp} resetValue={1} dispatchFunc={ setNoiseWarp } />
		</div>
	)
}
