import {
    MOSTRAR_CONVOCADOS,
    AGREGAR_CONVOCADO,
    ERROR_CONVOCADO,
    LIMPIAR_CONVOCADOS,
    ACTUALIZAR_CONVOCADO,
    MOSTRAR_ASISTENCIA_UNICA,
    ERROR_ASISTENCIA,
    MOSTRAR_CONVOCADOS_GRUPOS,
    MOSTRAR_ASISTENCIA_PUNTO,

    LIMPIAR_CONVOCADOS_ARCHIVADOS,
    MOSTRAR_CONVOCADOS_ARCHIVADOS,

    LIMPIAR_CRONOGRAMA,
    LIMPIAR_INVENTARIO,
    LIMPIAR_PARTES_DIAS,
    LIMPIAR_PRODUCTOS,
    LIMPIAR_PUNTOS,
    LIMPIAR_NOTICIAS,
    LIMPIAR_NUTRI_NOTICIAS,
    LIMPIAR_PROGRAMAS,
    LIMPIAR_LIST_USERS
} from "../Types/types.js"

import { fetchConToken, fetchConTokenSinFile } from "../../Components/helpers/fetch";
import { AlertaModal } from "../../Components/Layouts/Alertas/ModalAlerta.jsx";

export const getConvocados = (limitConv,skipConv) => async (dispatch) => {

    dispatch({type: LIMPIAR_INVENTARIO})
    dispatch({type: LIMPIAR_PARTES_DIAS})
    dispatch({type: LIMPIAR_PRODUCTOS})
    dispatch({type: LIMPIAR_CONVOCADOS})
    dispatch({type: LIMPIAR_CRONOGRAMA})
    dispatch({type: LIMPIAR_NOTICIAS})
    dispatch({type: LIMPIAR_NUTRI_NOTICIAS})
    dispatch({type: LIMPIAR_PROGRAMAS})
    dispatch({type: LIMPIAR_LIST_USERS})
    dispatch({type: LIMPIAR_PUNTOS})
    
      try {
        const res = await fetchConToken(`ver-convocados?limitConv=${limitConv}&skipConv=${skipConv}`)
        const body = await res.json()
       
    
        dispatch({
        type: MOSTRAR_CONVOCADOS,
        payload: body
    })
    
    } catch (error) {
      console.log(error)
      dispatch({
        type: ERROR_CONVOCADO,
        payload: { 
            msg: error
        }
    })
    }
}

export const getConvocadosArchivado = (limitArc,skipArc) => async (dispatch) => {

    dispatch({type: LIMPIAR_CONVOCADOS_ARCHIVADOS})
    
      try {
        const res = await fetchConToken(`ver-convocados-archivados?limitArc=${limitArc}&skipArc=${skipArc}`)
        const body = await res.json()
       
    
        dispatch({
        type: MOSTRAR_CONVOCADOS_ARCHIVADOS,
        payload: body
    })
    
    } catch (error) {
      console.log(error)
      dispatch({
        type: ERROR_CONVOCADO,
        payload: { 
            msg: error
        }
    })
    }
}

export const getConvocadosArchivadosMes = (fechaInicio, fechaFinal, limitArc,skipArc) => async (dispatch) => {
    /* ver-convocados-archivados-fecha */

    dispatch({type: LIMPIAR_CONVOCADOS_ARCHIVADOS})
    
      try {
        const res = await fetchConToken(`ver-convocados-archivados-fecha?fechaInicio=${fechaInicio}&fechaFinal=${fechaFinal}&limitArc=${limitArc}&skipArc=${skipArc}`)
        const body = await res.json()
       
    
        dispatch({
        type: MOSTRAR_CONVOCADOS_ARCHIVADOS,
        payload: body
    })
    
    } catch (error) {
      /* console.log(error) */
      dispatch({
        type: ERROR_CONVOCADO,
        payload: { 
            msg: error
        }
    })
    }
}

export const getConvocadoGrupo = (data) => async (dispatch) => {
    dispatch({type: LIMPIAR_CONVOCADOS})
    
      try {
       
        dispatch({
        type: MOSTRAR_CONVOCADOS_GRUPOS,
        payload: data
    })
    
    } catch (error) {
      console.log(error)
      dispatch({
        type: ERROR_CONVOCADO,
        payload: { 
            msg: error
        }
    })
    }
}

export const getAsistencias = () => async (dispatch) => {
    dispatch({type: LIMPIAR_CONVOCADOS})
    try {
      const res = await fetchConToken(`ver-asistencia-puntos`)
      const body = await res.json()

  
      dispatch({
      type: MOSTRAR_ASISTENCIA_UNICA,
      payload: body
  })
  
  } catch (error) {
   /*  console.log(error) */
    dispatch({
      type: ERROR_ASISTENCIA,
      payload: { 
          msg: error
      }
  })
  }
}

export const getAsistenciaUnica = (data) => async (dispatch) => {

    try {

        dispatch({
        type: MOSTRAR_ASISTENCIA_PUNTO,
        payload: data
    })
    
    } catch (error) {
     
      dispatch({
        type: ERROR_ASISTENCIA,
        payload: { 
            msg: error
        }
    })
    }

}

export const guardarConvocados = (data) => async (dispatch) => {
    
    const resp = await fetchConToken(`guardar-convocados`, data, 'POST');
    try {
        console.log(resp)
        if (resp.status == 200) {
            return AlertaModal({
                tituloModal: "Se Guardo La Lista De Convocados",
                tipoModal: 'success',
                colorModal: '#7cd164',
                tiempoModal: 2000
              })
        }
        else  {
            return AlertaModal({
                tituloModal: "Error Al Guardar La Lista",
                tipoModal: 'error',
                colorModal: '#f5061d',
                tiempoModal: 2000
              })
        }
        
    } catch (error) {
        dispatch({
            type: ERROR_ASISTENCIA,
            payload: { 
                msg: error
            }
        })
    }
}

export const guardarAsistencia = (idAsistencia ,data) => async (dispatch) => {
    
    const resp = await fetchConToken(`guardar-asistencia-puntos/${idAsistencia}`, data, 'PUT');

    /* console.log(resp) */
    try {
        if (resp.status == 200) {
            return AlertaModal({
                tituloModal: "Se Guardo La Asistencia",
                tipoModal: 'success',
                colorModal: '#7cd164',
                tiempoModal: 2000
              })
        }
        else  {
            return AlertaModal({
                tituloModal: "Error Al Guardar",
                tipoModal: 'error',
                colorModal: '#f5061d',
                tiempoModal: 2000
              })
        }
        
    } catch (error) {
        dispatch({
            type: ERROR_ASISTENCIA,
            payload: { 
                msg: error
            }
        })
    }
}

export const cambiarEstadoLista = (idLista, data) => async (dispatch) => {

    const resp = await fetchConToken(`archivar-planilla/${idLista}`, data, 'PUT');

    try {
        if (resp.status == 200) {
            return AlertaModal({
                tituloModal: "Se Actualizó La Lista",
                tipoModal: 'success',
                colorModal: '#7cd164',
                tiempoModal: 2000
              })
        }
        else  {
            return AlertaModal({
                tituloModal: "Error Al Actualizar",
                tipoModal: 'error',
                colorModal: '#f5061d',
                tiempoModal: 2000
              })
        }
        
    } catch (error) {
        dispatch({
            type: ERROR_ASISTENCIA,
            payload: { 
                msg: error
            }
        })
    }
}

export const eliminarPlanillaLog = (idLista) => async (dispatch) => {
    /* console.log(idLista) */
    const resp = await fetchConTokenSinFile(`eliminar-planilla-log/${idLista}`, 'PUT');

    try {

        /* console.log(resp) */
        if (resp.status == 200) {
            return AlertaModal({
                tituloModal: "Se Elimino Correctamente La Lista",
                tipoModal: 'success',
                colorModal: '#7cd164',
                tiempoModal: 2000
              })
        }
        else  {
            return AlertaModal({
                tituloModal: "Error Al Eliminar La Lista",
                tipoModal: 'error',
                colorModal: '#f5061d',
                tiempoModal: 2000
              })
        }
        
    } catch (error) {
        dispatch({
            type: ERROR_ASISTENCIA,
            payload: { 
                msg: error
            }
        })
    }
}

export const actualizarPlanillaConvocados = (idLista, data) => async (dispatch) => {
    try {
        const res = await fetchConToken(`actualizar-planilla/${idLista}`, data, 'PUT')
        console.log(res)
        if (res.status == 200) {
            return AlertaModal({
                tituloModal: "Se Actualizo La Lista De Convocados",
                tipoModal: 'success',
                colorModal: '#7cd164',
                tiempoModal: 2000
              })
        }
        else  {
            return AlertaModal({
                tituloModal: "Error Al Actualizar La Lista",
                tipoModal: 'error',
                colorModal: '#f5061d',
                tiempoModal: 2000
              })
        }
    } catch (error) {
        dispatch({
            type: ERROR_CONVOCADO,
            payload: { 
                msg: error
            }
        })
    }
}