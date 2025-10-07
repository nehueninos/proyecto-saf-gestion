import {
    FETCH_REGISTRO_SUCCESS,
    FETCH_REGISTRO_ERROR,
    CLEAR_REGISTRO, 
    MOSTRAR_USUARIOS, 
    ERROR_MOSTRAR_USUARIOS,
    LIMPIAR_LIST_USERS,
    MOSTRAR_USUARIO_UNICO,
    MOSTRAR_ROLES, 
    ERROR_ROLES
  } from "../Types/types";
  
  
  const INITIAL_STATE = {
    loading: false,
    data: [],
    error: '',
    listaUsers: [],
    errorListaUsers: null,
    usuarioUnico: {},
    listaRoles: [],
    errorRoles: ''
  };
  
  
  
  export default function (state = INITIAL_STATE, action) {
    switch (action.type) {
      case MOSTRAR_USUARIOS:
        return {
          loading: false,
          listaUsers: action.payload,
        };
      case MOSTRAR_ROLES:
        return {
          loading: false,
          listaRoles: action.payload,
        };
      case MOSTRAR_USUARIO_UNICO:
        return {
          loading: false,
          usuarioUnico: action.payload,
        };
      case ERROR_MOSTRAR_USUARIOS:
        return {
          loading: false,
          listaUsers: [],
          errorListaUsers: action.payload
        };
      case ERROR_ROLES:
        return {
          loading: false,
          listaRoles: [],
          errorRoles: action.payload
        };
      case LIMPIAR_LIST_USERS:
        return {
          loading: false,
          data: [],
          error: '',
          listaUsers: [],
          errorListaUsers: null
        };
      case FETCH_REGISTRO_ERROR:
        return {
          loading: false,
          data: [],
          error: action.payload
        };
      case CLEAR_REGISTRO:
        return {
          ...state,
          data: null,
          error: ''
        }
      case FETCH_REGISTRO_SUCCESS:
        return {
          loading: false,
          data: action.payload,
          error: '',
        };
      default:
        return state;
    }
  };
  
  