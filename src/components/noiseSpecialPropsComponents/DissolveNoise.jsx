import { useSelector } from "react-redux"
import InputSlider from "../InputSlider"
import { setNoiseContrast, setNoiseOctaves, setNoiseSeed } from '../../features/DissolveNoiseParamsSlice'

export default function DissolveNoise() {
	const noiseProps = useSelector(state => state.dissolveNoiseProps)

	return (
		<div className="params-container">
			<InputSlider sliderName='对比度' minVal={0.5} maxVal={5} defaultInputValue={noiseProps.noiseContrast} resetValue={1.9} dispatchFunc={ setNoiseContrast } />
			<InputSlider sliderName='分形层数' minVal={1} maxVal={8} defaultInputValue={noiseProps.noiseOctaves} resetValue={5} dispatchFunc={ setNoiseOctaves } />
			<InputSlider sliderName='随机种子' minVal={0} maxVal={100} defaultInputValue={noiseProps.noiseSeed} resetValue={0} dispatchFunc={ setNoiseSeed } />
		</div>
	)
}
