import * as yup from "yup";
import { Field, Form, Formik } from "formik";

import PropTypes from "prop-types";
import react, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import { Link, useHistory } from "react-router-dom";
import "./StylesAsistencias/AgregarConvocados.css";
import {
  mostrarPunto,
} from "../../../../Redux/Actions/puntos.action";
import { getConvocados, actualizarPlanillaConvocados, eliminarPlanillaLog } from "../../../../Redux/Actions/asistencia.action";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import MensajeErrorInput from "../../../../Components/Layouts/Alertas/MensajeErrorInput";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const EditarConvocados = ({
  actualizarPlanillaConvocados,
  eliminarPlanillaLog,
  lista: { convocadosPunto, loading },
}) => {
  const fechaItem = new Date(convocadosPunto[0]?.fecha);
  const anio = fechaItem?.getFullYear();
  const mes = ("0" + (fechaItem?.getMonth() + 1)).slice(-2);
  const dia = ("0" + fechaItem?.getDate()).slice(-2);

 /*  console.log(convocadosPunto) */
  const [inputFecha, setInputFecha] = useState(`${anio}-${mes}-${dia}`);
  const [inputPuntoSeleccionado, setInputSeleccionado] = useState(null);
 /*  const [idListaSeleccionada, setIdListaSeleccionada] = useState(null) */
  const [cantidadList, setCantidadList] = useState([
   
  ]);

  /* onsole.log(inputPuntoSeleccionado) */

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const list = [...cantidadList];
    list[index][name] = value;
    setCantidadList(list);
  };

  const handleDelete = (index) => {
    const list = [...cantidadList];
    list.splice(index, 1);
    setCantidadList(list);
  };

  const handleAdd = () => {
    setCantidadList([...cantidadList, { nombreCompleto: "", funcion: "" }]);
  };
  const [listaPorPunto, setListaPorPunto] = useState();
  const seleccionarPunto = (item) => {
    /* console.log(item) */
    setInputSeleccionado(item);

    for (var i = 0; i < convocadosPunto?.length; i++) {
      if(convocadosPunto[i].uid == item){
        /* console.log(convocadosPunto[i]) */
        setListaPorPunto(convocadosPunto[i].lista)
      }
    }
  };

  useEffect(()=>{
    let arrayLocal = []
    if(listaPorPunto?.length > 0){
      for (var i = 0; i < listaPorPunto?.length ; i++) {
       /*  console.log(listaPorPunto[i]) */
       arrayLocal.push({ nombreCompleto: listaPorPunto[i].nombreCompleto, funcion: listaPorPunto[i].funcion })
      }
      
    }
    setCantidadList(arrayLocal)
  },[listaPorPunto])

  const [isLoading, setIsLoading] = useState(false);
  let history = useHistory()
  const agregarNuevoConvocado = async () => {
    setIsLoading(true);
    let fechaFor = new Date(inputFecha + "T07:30")
   
   
    let nuevaLista = {
      fecha: fechaFor,
      lista: cantidadList,
    };

    /* console.log(inputPuntoSeleccionado) */

    await actualizarPlanillaConvocados(inputPuntoSeleccionado, nuevaLista)
    setIsLoading(false);
    setCantidadList([])
    setInputSeleccionado(null)
    history.push('/convocados')
  };


  const MySwal = withReactContent(Swal);
  const eliminarLogLista = (id) => {

    return MySwal.fire({
      title:  "¿Quieres Eliminar La Planilla?" ,
      icon: 'error',
      imageWidth: 100,
      imageHeight: 100,
      showCancelButton: true,
      confirmButtonColor: "#f5061d",
      cancelButtonColor: "#3085d6",
      
      cancelButtonText: "Cancelar!",
      confirmButtonText: "Eliminar",
    }).then((result) => {
      if (result.isConfirmed) {
        eliminarPlanillaLog(id);
        Swal.fire("Listo!", "La Planilla Fue Eliminada.", "success").then(
          (resultClose) => {
            history.push("/convocados");
          }
        );
      }
    });
  };


  
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div class="card-body">
                <div align="center">
                  <h4 className="card-title">NUEVA LISTA DE CONVOCADOS</h4>
                  <input
                    type="Date"
                    className="form-control inputConvocados"
                    value={inputFecha}
                    onChange={(e) => {
                      setInputFecha(e.target.value);
                    }}
                  />
                  <hr />
                  {convocadosPunto.length > 0 ? (
                    <div className="row py-2" >
                       {
                        convocadosPunto.map((item)=>{
                          return(
                            <div className="col-md-4 mb-3" key={item?.uid}>
                              {inputPuntoSeleccionado == item?.uid ? (
                                <button
                                  type="button"
                                  className="btn btn-success btn-icon-text"
                                  onClick={() => {
                                    seleccionarPunto(item?.uid);
                                  }}
                                >
                                  <i className="ti-check"> </i>
                                  {item?.punto?.nombre}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="btn btn-info btn-icon-text"
                                  
                                  onClick={() => {
                                    seleccionarPunto(item?.uid);
                                  }}
                                >
                                  <i className="ti-location-pin"> </i>
                                 {item?.punto?.nombre}
                                </button>
                              )}
                            </div>
                          )
                        })
                       }
                    </div>
                  ) : (
                    <div>
                      <Spinner />
                    </div>
                  )}

                  <hr />
                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr align="center">
                          <th>#</th>
                          <th>Nombre y Apellido</th>
                          <th>Funciones</th>
                          <th>Convocado</th>
                        </tr>
                      </thead>
                      <>
                        {cantidadList.length > 0 ? (
                          <tbody>
                            {cantidadList.map((data, i) => {
                              const last = cantidadList.length - 1;

                              return (
                                <tr align="center" key={i}>
                                  <td></td>
                                  <td>
                                    <input
                                      type="text"
                                      className="form-control inputConvocados"
                                      name="nombreCompleto"
                                      value={data.nombreCompleto}
                                      placeholder="Nombre y Apellido"
                                      onChange={(e) => handleChange(e, i)}
                                    />
                                  </td>

                                  <td>
                                    <div className="content-select">
                                      <select
                                        className="form-select"
                                        name="funcion"
                                        onChange={(e) => handleChange(e, i)}
                                        value={data.funcion}
                                      >
                                        <option value="">
                                          Seleccionar Una Funcion:
                                        </option>
                                        <option value="coordinadora">
                                          Coordinador/a
                                        </option>
                                        <option value="caja">Caja</option>
                                        <option value="logistica">
                                          Logistica
                                        </option>
                                        <option value="comercializacion">
                                          Comercializacion
                                        </option>
                                      </select>
                                    </div>
                                  </td>

                                  <td>
                                    {last == i ? (
                                      <button
                                        type="button"
                                        className="btn btn-inverse-success mx-2"
                                        onClick={() => {
                                          handleAdd();
                                        }}
                                      >
                                        <i className="ti-hand-point-down"></i>{" "}
                                        Otro
                                      </button>
                                    ) : null}
                                    <button
                                      type="button"
                                      className="btn btn-inverse-danger mx-2"
                                      onClick={() => {
                                        handleDelete(i);
                                      }}
                                    >
                                      <i className="ti-close"></i>
                                    </button>
                                    {/*   <button
                              type="button"
                              className="btn btn-inverse-danger "
                            >
                              <i className="ti-thumb-down"></i> Eliminar
                            </button> */}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        ) : null}
                      </>
                    </table>
                    {cantidadList.length > 0 ? (
                      <div align="center" className="py-4">
                        {isLoading ? (
                          <Spinner />
                        ) : (
                          <>
                          <button
                            className="btn btn-warning mx-2 my-2"
                            
                            onClick={() => {
                              agregarNuevoConvocado();
                            }}
                          >
                            Actualizar Planilla
                          </button>
                          <button
                            className="btn btn-danger mx-2 my-2"
                            onClick={() => {
                              eliminarLogLista(inputPuntoSeleccionado);
                            }}
                          >
                            Eliminar Planilla
                          </button>
                          </>
                        )}
                      </div>
                    ) : (
                      <div align="center" className="py-4">
                        <p>Seleccionar Un Punto </p>
                      </div>
                    )}
                    {/* {partes_dias.length == 0 ? (
                      <div align="center" style={{marginTop: "20px"}}>
                        <h6>No hay Partes Del Dia Cargados</h6>
                      </div>
                    ) : null} */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </Container>
  );
};

/* EditarConvocados.propTypes = {
  actualizarPlanillaConvocados: PropTypes.func.isRequired,
  eliminarPlanillaLog: PropTypes.func.isRequired,
  convocadosPunto: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  lista: state.asistenciaReducer,
});

export default connect(mapStateToProps, {
  mostrarPunto,actualizarPlanillaConvocados,eliminarPlanillaLog,

})(EditarConvocados);

