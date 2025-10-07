import * as yup from "yup";
import { Field, Form, Formik } from "formik";

import PropTypes from "prop-types";
import react, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import { Link } from "react-router-dom";
import "./StylesAsistencias/AgregarConvocados.css";
import { mostrarPunto } from "../../../../Redux/Actions/puntos.action";
import { getConvocados } from "../../../../Redux/Actions/asistencia.action";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import MensajeErrorInput from "../../../../Components/Layouts/Alertas/MensajeErrorInput";
import { PDFDownloadLink } from "@react-pdf/renderer";
import DocuAsistencias from "../PDF/DocuAsistencias";

const VerConvocadosAsistencia = ({ lista: { convocadosPunto, loading } }) => {
  const fechaItem = new Date(convocadosPunto[0]?.fecha);
  const anio = fechaItem?.getFullYear();
  const mes = ("0" + (fechaItem?.getMonth() + 1)).slice(-2);
  const dia = ("0" + fechaItem?.getDate()).slice(-2);

  /*   console.log(convocadosPunto) */
  const [inputFecha, setInputFecha] = useState(`${anio}-${mes}-${dia}`);
  const [inputPuntoSeleccionado, setInputSeleccionado] = useState(null);
  const [nombrePunto, setNombrePunto] = useState("")
  const [cantidadList, setCantidadList] = useState([]);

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
   
    setInputSeleccionado(item?.uid);
    
    if(item?.punto?.tipo == "PuntoBarrio" || item?.punto?.tipo == "PuntoInterior"){
      setNombrePunto(item?.punto?.barrio)
    }else{
      setNombrePunto(item?.punto?.nombre)
    }

    for (var i = 0; i < convocadosPunto?.length; i++) {
      if (convocadosPunto[i].uid == item?.uid) {
        setListaPorPunto(convocadosPunto[i].lista);
      }
    }
  };

  useEffect(() => {
    let arrayLocal = [];
    if (listaPorPunto?.length > 0) {
      for (var i = 0; i < listaPorPunto?.length; i++) {
        /*  console.log(listaPorPunto[i]) */
        arrayLocal.push({
          nombreCompleto: listaPorPunto[i].nombreCompleto,
          funcion: listaPorPunto[i].funcion,
        });
      }
    }
    setCantidadList(arrayLocal);
  }, [listaPorPunto]);

  const [isLoading, setIsLoading] = useState(false);
  const agregarNuevoConvocado = async () => {
    setIsLoading(true);
    let fechaFor = new Date(inputFecha + "T07:30");

    let nuevaLista = {
      fecha: fechaFor,
      punto: inputPuntoSeleccionado,
      lista: cantidadList,
    };

    setIsLoading(false);
    setCantidadList([]);
    setInputSeleccionado(null);
    setNombrePunto("")
  };

  /* console.log(listaPorPunto) */

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div class="card-body">
                <div align="center">
                  <h4 className="card-title">LISTA DE ASISTENCIAS {inputFecha}</h4>
                  
                  <hr />
                  {convocadosPunto.length > 0 ? (
                    <div className="row py-2">
                      {convocadosPunto.map((item) => {
                        /* console.log(item) */
                        return (
                          <div className="col-md-4 mb-3">
                            {inputPuntoSeleccionado == item?.uid ? (
                              <button
                                type="button"
                                className="btn btn-success btn-icon-text"
                                onClick={() => {
                                  seleccionarPunto(item);
                                }}
                              >
                                <i className="ti-check"> </i>
                                {
                                  item?.punto?.tipo == "PuntoBarrio" || item?.punto?.tipo == "PuntoInterior" ?
                                  item?.punto?.barrio 
                                  : item?.punto?.nombre
                                }
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-info btn-icon-text"
                                onClick={() => {
                                  seleccionarPunto(item);
                                }}
                              >
                                <i className="ti-location-pin"> </i>
                                {
                                  item?.punto?.tipo == "PuntoBarrio" || item?.punto?.tipo == "PuntoInterior" ?
                                  item?.punto?.barrio 
                                  : item?.punto?.nombre
                                }
                              </button>
                            )}
                          </div>
                        );
                      })}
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
                          <th>Nombre y Apellido</th>
                          <th>Asistencia</th>
                          <th>Hora De LLegada</th>
                          <th>Hora De Salida</th>
                        </tr>
                      </thead>
                      <>
                        {listaPorPunto?.length > 0 ? (
                          <tbody>
                            {listaPorPunto?.map((data, i) => {
                              /* console.log(data); */
                              return (
                                <tr align="center">
                                  <td>{data?.nombreCompleto}</td>
                                  <td>
                                    {data?.asistencia?.length > 0 ? (
                                      <>
                                        {data?.asistencia?.map((item) => {
                                          if (item?.presente == true) {
                                            return (
                                              <label className="badge badge-success">
                                                Presente
                                              </label>
                                            );
                                          } else if (item?.tardanza == true) {
                                            return (
                                              <label className="badge badge-warning">
                                                Tardanza
                                              </label>
                                            );
                                          } else if (item?.falta == true) {
                                            return (
                                              <label className="badge badge-danger">
                                                Falta
                                              </label>
                                            );
                                          } else {
                                            return (
                                              <label className="badge badge-info">
                                                Todavia No Se Registro Su
                                                Asistencia
                                              </label>
                                            );
                                          }
                                        })}
                                      </>
                                    ) : (
                                      <>
                                        <label className="badge badge-info">
                                          Sin Registro
                                        </label>
                                      </>
                                    )}
                                  </td>

                                  <td>
                                  {data?.asistencia?.length > 0 ? (
                                      <>
                                        {data?.asistencia?.map((item) => {
                                          return item?.horaDeLlegada;
                                        })}
                                      </>
                                    ) : (
                                      "Sin Hora De Entrada"
                                    )}
                                  </td>
                                  <td>
                                  {data?.asistencia?.length > 0 ? (
                                      <>
                                        {data?.asistencia?.map((item) => {
                                          return item?.horaDeSalida;
                                        })}
                                      </>
                                    ) : (
                                      "Sin Hora De Salida"
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        ) : null}
                      </>
                    </table>
{/* listaPorPunto */}


                          {cantidadList.length > 0 ? 
                          <div align="center">         
                          <PDFDownloadLink document={<DocuAsistencias 
                          puntoAsistencia={nombrePunto} 
                          fechaAsistencia={inputFecha} 
                          lista={listaPorPunto} />} 

                          fileName={"Asistencia " + nombrePunto + "-" + inputFecha}>
                            
                          <button className="btn btn-success mx-2">Descargar PDF</button>
                          </PDFDownloadLink>
                      </div>
                          : null}
                        

                    {cantidadList.length > 0 ? null : (
                      <div align="center" className="py-4">
                        <p>Seleccionar Un Punto </p>
                      </div>
                    )}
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

VerConvocadosAsistencia.propTypes = {
  convocadosPunto: PropTypes.object.isRequired,
};

const mapStateToProps = (state) => ({
  lista: state.asistenciaReducer,
});

export default connect(mapStateToProps, {
  mostrarPunto,
})(VerConvocadosAsistencia);
