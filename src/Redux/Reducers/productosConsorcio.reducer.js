import {
    MOSTRAR_PRODUCTOS_VERDURAS,
    ERROR_PRODUCTOS_VERDURAS,
    LIMPIAR_PRODUCTOS_VERDURAS
} from "../Types/types";
  
  const INITIAL_STATE = {
    productosVerduras: [],
    cantidad_productos_verduras: 0,
    loading: {},
    error : {}
  };
  
  export default function (state = INITIAL_STATE, action) {
  
    switch (action.type) {
      case MOSTRAR_PRODUCTOS_VERDURAS:
        return {
          ...state,
          productosVerduras: action.payload,
          loading: false
        };
      case ERROR_PRODUCTOS_VERDURAS:
        return {
          ...state,
          error: action.payload,
          loading: false
        };
      case LIMPIAR_PRODUCTOS_VERDURAS:
        return {
            productosVerduras: [],
            cantidad_productos_verduras: 0,
            loading: {},
            error : {}
        };
      default:
        return state;
    }
  };
  