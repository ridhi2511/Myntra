import {legacy_createStore as createstore} from 'redux'
import ConnectedComponent from './ConnectedComponent'
import Reducer from './Reducer'
const Store = createstore(Reducer)
export default Store