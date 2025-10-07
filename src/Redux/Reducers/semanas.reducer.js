import { 
    MOSTRAR_LISTA_SEMANAS,
    LIMPIAR_LISTA_SEMANAS,
    ERROR_LISTA_SEMANAS,
    CAMBIAR_ESTADO_SEMANA
} from "../Types/types";
  
  const initialState = {
    listaSemanas: [],
    loading: true,
    error: {},
  };
  
  export default function (state = initialState, action) {
    const { type, payload } = action;
  
    switch (type) {
      case MOSTRAR_LISTA_SEMANAS:
        return {
          listaSemanas: payload,
          loading: false,
          error: {},
        };
      case ERROR_LISTA_SEMANAS:
        return {
          listaSemanas: [],
          error: payload,
          loading: false,
        };
  
      default:
        return state;
    }
  }
    