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
    MOSTRAR_CONVOCADOS_ARCHIVADOS
} from "../Types/types.js"
  
  const INITIAL_STATE = {
    convocados: [],
    listaPDF: [],
    archivados: [],
    convocadosPunto: [],
    asistenciaPunto:[],
    asistenciaUnicaPunto: [],
    loading: true,
    errorConvocados : {},
    errorAsistencias: {},

    totalPaginaConvocados : [],
    totalPaginaArchivados: []
  };
  
  export default function (state = INITIAL_STATE, action) {
  
    switch (action.type) {
      case MOSTRAR_CONVOCADOS:
        return {
          ...state,
          convocados: action.payload.convocadosArray,
          totalPaginaConvocados: action.payload.totalPageConvocados,
          loading: false
        };
      case MOSTRAR_CONVOCADOS_ARCHIVADOS:
        return {
          ...state,
          archivados: action.payload.archivadosArray,
          totalPaginaArchivados: action.payload.totalPageArchivados,
          listaPDF: action.payload.listaOrd,
          loading: false
        };
      case MOSTRAR_CONVOCADOS_GRUPOS:
        return {
          ...state,
          convocadosPunto: action.payload,
          loading: false
        };
      case MOSTRAR_ASISTENCIA_UNICA:
        return {
          ...state,
          asistenciaPunto: action.payload,
          loading: false
        };
      case MOSTRAR_ASISTENCIA_PUNTO:
        return {
          ...state,
          asistenciaUnicaPunto: action.payload,
          loading: false
        };
      case ERROR_CONVOCADO:
        return {
          ...state,
          errorConvocados: action.payload,
          loading: false
        };
      case ERROR_ASISTENCIA:
        return {
          ...state,
          errorAsistencias: action.payload,
          loading: false
        };
      case LIMPIAR_CONVOCADOS:
        return {
          convocados: [],
          convocadosPunto: [],
          asistenciaPunto:[],
          loading: true,
          errorConvocados : {},
          errorAsistencias: {}
        };
      case LIMPIAR_CONVOCADOS_ARCHIVADOS:
        return {
          archivados: [],
          convocadosPunto: [],
          asistenciaPunto:[],
          loading: true,
          errorConvocados : {},
          errorAsistencias: {}
        };
      default:
        return state;
    }
  };