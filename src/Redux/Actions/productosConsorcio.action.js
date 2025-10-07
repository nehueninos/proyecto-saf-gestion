

import {
    MOSTRAR_PRODUCTOS_VERDURAS,
    ERROR_PRODUCTOS_VERDURAS,
    LIMPIAR_PRODUCTOS_VERDURAS
} from "../Types/types";


import { fetchConToken, fetchConTokenFiles } from '../../Components/helpers/fetch';

//Get Inventarios
export const mostrarProductosVerduras = () => async dispatch => {

    dispatch({type: LIMPIAR_PRODUCTOS_VERDURAS})
    try {
       /* ?limit=${limit}&skip=${skip} */
        const res = await fetchConToken(`ver-productos-verduras`)

        const data = await res.json()
        //console.log(res)
        dispatch({
            type: MOSTRAR_PRODUCTOS_VERDURAS,
            payload: data
        })
        
    } catch (err) {
        dispatch({
            type: ERROR_PRODUCTOS_VERDURAS,
            payload: { 
                msg: err
            }
        })
    }
}