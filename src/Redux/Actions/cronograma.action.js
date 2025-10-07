
/* import axios from "axios"; */
import { fetchConToken } from "../../Components/helpers/fetch";

import { 
    VER_CRONOGRAMA,
    VER_CRONOGRAMA_UNICO,
    ERROR_CRONOGRAMA,
    LIMPIAR_CRONOGRAMA,
    ACTUALIZAR_CRONOGRAMA,

    LIMPIAR_INVENTARIO,
    LIMPIAR_PARTES_DIAS,
    LIMPIAR_PRODUCTOS,
    LIMPIAR_PUNTOS,
    LIMPIAR_CONVOCADOS_ARCHIVADOS,
    LIMPIAR_CONVOCADOS,
    LIMPIAR_NOTICIAS,
    LIMPIAR_NUTRI_NOTICIAS,
    LIMPIAR_PROGRAMAS,
    LIMPIAR_LIST_USERS
} from "../Types/types";



export const getCronograma = () => async (dispatch) => {

 /*  dispatch({type: LIMPIAR_INVENTARIO})
  dispatch({type: LIMPIAR_PARTES_DIAS})
  dispatch({type: LIMPIAR_PRODUCTOS})
  dispatch({type: LIMPIAR_CONVOCADOS_ARCHIVADOS})
  dispatch({type: LIMPIAR_CONVOCADOS})
  dispatch({type: LIMPIAR_CRONOGRAMA})
  dispatch({type: LIMPIAR_NOTICIAS})
  dispatch({type: LIMPIAR_NUTRI_NOTICIAS})
  dispatch({type: LIMPIAR_PROGRAMAS})
  dispatch({type: LIMPIAR_LIST_USERS})
  dispatch({type: LIMPIAR_PUNTOS}) */
  
  try {
    const res = await fetchConToken(`ver-cronograma`)
    const body = await res.json()
    /* console.log(res) */

    dispatch({
    type: VER_CRONOGRAMA,
    payload: body
})

} catch (error) {
 /*  console.log(error) */
  dispatch({
    type: ERROR_CRONOGRAMA,
    payload: { 
        msg: error
    }
})
}
}

export const actualizarCronograma = (idCronograma, idCronogramaPunto, data) => async (dispatch) => {
  /* console.log(idCronograma, idCronogramaPunto, data) */

  try {

    const res = await fetchConToken(`/actualizar-cronograma/${idCronograma}/${idCronogramaPunto}`, data, 'PUT')
    /* console.log(res) */

    if (res.ok) {

      return AlertaModal({
        tituloModal: "Cronograma Actualizado",
        tipoModal: 'success',
        colorModal: '#7cd164',
        tiempoModal: 2000
      })

    } else {

      return AlertaModal({
        tituloModal: "Error Al Actualizar Cronograma",
        tipoModal: 'error',
        colorModal: '#f5061d',
        tiempoModal: 2000
      })
    }

  } catch (error) {
    dispatch({
      type: ERROR_CRONOGRAMA,
      payload: { 
          msg: error
      }
  })
  }
}

export const actualizarEstadoCronograma = (idCronograma, idCronogramaPunto, data) => async (dispatch) => {


  try {

    const res = await fetchConToken(`/actualizar-estado-cronograma/${idCronograma}/${idCronogramaPunto}`, data, 'PUT')
  /*   console.log(res) */

    if (res.ok) {

      return AlertaModal({
        tituloModal: "Cronograma Actualizado",
        tipoModal: 'success',
        colorModal: '#7cd164',
        tiempoModal: 2000
      })

    } else {

      return AlertaModal({
        tituloModal: "Error Al Actualizar Cronograma",
        tipoModal: 'error',
        colorModal: '#f5061d',
        tiempoModal: 2000
      })
    }

  } catch (error) {
    dispatch({
      type: ERROR_CRONOGRAMA,
      payload: { 
          msg: error
      }
  })
  }
}