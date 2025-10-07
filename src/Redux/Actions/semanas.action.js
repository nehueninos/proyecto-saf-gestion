import { 
    MOSTRAR_LISTA_SEMANAS,
    LIMPIAR_LISTA_SEMANAS,
    ERROR_LISTA_SEMANAS,
    CAMBIAR_ESTADO_SEMANA
} from "../Types/types";
  
  import { fetchConToken, fetchConTokenSinFile, fetchSinToken } from "../../Components/helpers/fetch";
  import axios from 'axios'

  
  
  //GET semanas
  export const mostrarSemanas = () => async dispatch => {

    try {
        const res = await fetchConToken(`ver-semanas`)
        const body = await res.json();
     
        dispatch({
            type: MOSTRAR_LISTA_SEMANAS,
            payload: body
        })
        
    } catch (err) { 
        dispatch({
            type: ERROR_LISTA_SEMANAS,
            payload: { 
                msg: err
            }
        })
    }
  }
  
  export const cambiarEstadoSemana = (id, data) => async dispatch => {
    /* console.log(data) */
    const config = {headers : {'Content-Type':'application/json'}}
    let res = await axios.put(`https://soberaniabackend.onrender.com/api/cambiar-estado-semana/${id}`, data, config)
    
    console.log(res)
  }