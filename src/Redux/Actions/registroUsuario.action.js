import { 
  FETCH_REGISTRO_SUCCESS, 
  FETCH_REGISTRO_ERROR,
   MOSTRAR_USUARIOS, 
   ERROR_MOSTRAR_USUARIOS,
    LIMPIAR_LIST_USERS, 
    MOSTRAR_USUARIO_UNICO,
     MOSTRAR_ROLES, 
     ERROR_ROLES ,
    
     LIMPIAR_INVENTARIO,
    LIMPIAR_PARTES_DIAS,
    LIMPIAR_PRODUCTOS,
    LIMPIAR_PUNTOS,
    LIMPIAR_CONVOCADOS_ARCHIVADOS,
    LIMPIAR_CONVOCADOS,
    LIMPIAR_CRONOGRAMA,
    LIMPIAR_NOTICIAS,
    LIMPIAR_NUTRI_NOTICIAS,
    LIMPIAR_PROGRAMAS
    } from "../Types/types";

import { fetchConToken, fetchSinToken } from "../../Components/helpers/fetch";
import axios from "axios";
import { AlertaModal } from "../../Components/Layouts/Alertas/ModalAlerta";

export const mostrarListaUsuarios = () => async (dispatch) => {

  dispatch({type: LIMPIAR_INVENTARIO})
  dispatch({type: LIMPIAR_PARTES_DIAS})
  dispatch({type: LIMPIAR_PRODUCTOS})
  dispatch({type: LIMPIAR_CONVOCADOS_ARCHIVADOS})
  dispatch({type: LIMPIAR_CONVOCADOS})
  dispatch({type: LIMPIAR_CRONOGRAMA})
  dispatch({type: LIMPIAR_NOTICIAS})
  dispatch({type: LIMPIAR_NUTRI_NOTICIAS})
  dispatch({type: LIMPIAR_PROGRAMAS})
  dispatch({type: LIMPIAR_LIST_USERS})
  dispatch({type: LIMPIAR_PUNTOS})
  
    try {
      const res = await fetchConToken(`ver-usuarios`)
      const body = await res.json()
     
  
      dispatch({
      type: MOSTRAR_USUARIOS,
      payload: body.reverse()
  })
  
  } catch (error) {
   /*  console.log(error) */
    dispatch({
      type: ERROR_MOSTRAR_USUARIOS,
      payload: { 
          msg: error
      }
  })
  }
}

export const mostrarUsuarioUnico = (Usuario) => async (dispatch) => {

  dispatch({
    type: MOSTRAR_USUARIO_UNICO,
    payload: Usuario,
})

};

export const actualizarUsuario = (idUser, data) => async (dispatch) => {

  /* console.log(idUser, data) */
  const config = {headers : {"Content-type": "multipart/form-data"}}
    try {
      

     const res = await axios.put(`https://soberaniabackend.onrender.com/api/actualizar-usuario/${idUser}`,data,config)
      /* console.log(res) */
      

      if(res.status == 200){
        return AlertaModal({
            tituloModal: "Usuario Actualizada (Recargar Navegador)",
            tipoModal: 'success',
            colorModal: '#7cd164',
            tiempoModal: 2000
        })    
    }else{
        return AlertaModal({
            tituloModal: "Error Al Actualizar El Usuario",
            tipoModal: 'error',
            colorModal: '#f5061d',
            tiempoModal: 2000
        })    
    }
     
  
  } catch (error) {
   /*  console.log(error) */
    dispatch({
      type: ERROR_MOSTRAR_USUARIOS,
      payload: { 
          msg: error
      }
  })
  }
}

export const fetchRegistroSuccess = (Usuario) => async (dispatch) => {

  dispatch({
    type: FETCH_REGISTRO_SUCCESS,
    payload: Usuario,
})

};

export const fetchRegistroError = (error) => async (dispatch) => {

  dispatch({
    type: FETCH_REGISTRO_ERROR,
    payload: error,
})
  
};

export const fetchRegistroUsuario = (data) => async (dispatch) => {
  const config = {headers : {"Content-type": "multipart/form-data"}}

  try {
    

   const res = await axios.post(`https://soberaniabackend.onrender.com/api/registro`,data,config)
    /* console.log(res) */
    

    if(res.status == 200){
      return AlertaModal({
          tituloModal: "Usuario Cargado",
          tipoModal: 'success',
          colorModal: '#7cd164',
          tiempoModal: 2000
      })    
  }else{
      return AlertaModal({
          tituloModal: "Error Al Cargar El Usuario",
          tipoModal: 'error',
          colorModal: '#f5061d',
          tiempoModal: 2000
      })    
  }
   

} catch (error) {
 /*  console.log(error) */
  dispatch({
    type: FETCH_REGISTRO_ERROR,
    payload: { 
        msg: error
    }
})
}
};

export const mostrarRoles = () => async (dispatch) => {
  
  
    try {
      const res = await fetchConToken(`ver-roles`)
      const body = await res.json()
     
  
      dispatch({
      type: MOSTRAR_ROLES,
      payload: body.reverse()
  })
  
  } catch (error) {
   /*  console.log(error) */
    dispatch({
      type: ERROR_ROLES,
      payload: { 
          msg: error
      }
  })
  }
}
