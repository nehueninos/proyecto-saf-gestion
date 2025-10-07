import React, { useEffect, useState, useRef } from "react";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";

import PropTypes from "prop-types";
import { connect } from "react-redux";

import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { mostrarPunto } from "../../../../Redux/Actions/puntos.action.js";

import { Link, Redirect, useHistory } from "react-router-dom";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import { mostrarProductosVerduras } from "../../../../Redux/Actions/productosConsorcio.action";
import imgDistribuidor from "../../../../Components/Assets/Images/Icons/distribuidores.png";
import imgCaja from "../../../../Components/Assets/Images/Icons/CajaVacia.png";

const AgregarInventarioV2 = ({
  mostrarPunto,
  punto: { puntos },
  productos: { productosVerduras, loading },
  mostrarProductosVerduras,
}) => {
  useEffect(() => {
    mostrarPunto();
    mostrarProductosVerduras();
  }, []);

  const [puntoSeleccionado, setPuntoSeleccionado] = useState("");
  const [inputSeleccionadosArray, setInputSeleccionadosArray] = useState([]);

  const guardarSeleccion = async (e, itemID) => {
    //console.log(e.target.checked)
    const { checked } = e.target;
    /*  console.log(checked); */
    if (checked == true) {
      setInputSeleccionadosArray([
        ...inputSeleccionadosArray,
        {
          itemID: itemID,
        },
      ]);
    } else {
      const remove = await removeIndex(inputSeleccionadosArray, itemID);
      // console.log(remove)
      const list = inputSeleccionadosArray;
      list.splice(remove, 1);
      setInputSeleccionadosArray([...list]);

      /* console.log(inputSeleccionadosArray); */
    }
  };

  const removeIndex = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      /*  console.log(list) */
      if (list[i].itemID === value) {
        /*   console.log(list) */
        return i;
      }
    }
  };

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className=" container-fluid  ">
            <div className="row justify-content-center ">
              <div className="col-lg-12 grid-margin stretch-card">
                <div className="card shadow">
                  <div className="card-body">
                    <div className="col-12 mt-3" align="center">
                      <br />
                      <h4 className="card-title">
                        <Link to="/inventario-productores">
                          <button
                            type="button"
                            className="btn btn-inverse-success btn-icon"
                          >
                            <i className="ti-arrow-left"></i>
                          </button>
                        </Link>{" "}
                        Volver
                      </h4>
                      <h2 className="card-title space">
                        AGREGAR NUEVO INVENTARIO PRODUCTOR
                      </h2>

                      <h6>Seleccionar Punto Fijo</h6>

                      {puntos?.length > 0 ? (
                        <div className="row py-2">
                          {puntos?.map((punto) => {
                            if (
                              punto?.mostrarPunto == true
                            ) {
                              return (
                                <div className="col-md-3 mb-3">
                                  {puntoSeleccionado?.idPunto == punto.uid ? (
                                    <button
                                      /* disabled={listaCreada} */
                                      type="button"
                                      className="btn btn-success btn-icon-text"
                                      onClick={() => {
                                        setPuntoSeleccionado({
                                          idPunto: punto?.uid,
                                          nomPunto: punto?.nombre,
                                        });
                                      }}
                                    >
                                      <i className="ti-check"> </i>
                                      {punto?.tipo ==
                                      "PuntoBarrio" /* || punto?.tipo == "PuntoInterior" */
                                        ? punto?.barrio
                                        : punto?.nombre}
                                    </button>
                                  ) : (
                                    <button
                                      /* disabled={listaCreada} */
                                      type="button"
                                      className="btn btn-info btn-icon-text"
                                      onClick={() => {
                                        setPuntoSeleccionado({
                                          idPunto: punto?.uid,
                                          nomPunto: punto?.nombre,
                                        });
                                      }}
                                    >
                                      <i className="ti-truck"> </i>
                                      {punto?.tipo ==
                                      "PuntoBarrio" /* || punto?.tipo == "PuntoInterior" */
                                        ? punto?.barrio
                                        : punto?.nombre}
                                    </button>
                                  )}
                                </div>
                              );
                            }
                          })}
                        </div>
                      ) : (
                        <div align="center">
                          <Spinner />
                        </div>
                      )}
                      <hr />
                      <div className="containerInputsCheck" align="center">
                        {productosVerduras.map((item) => {
                          let productoChecked;
                          let valorCantidad = null;
                          let valorUnidad = null;
                          let existeProducto = false;

                          for (
                            var i = 0;
                            i < inputSeleccionadosArray?.length;
                            i++
                          ) {
                            if (
                              inputSeleccionadosArray[i]?.itemID == item?.uid
                            ) {
                              productoChecked =
                                inputSeleccionadosArray[i]?.itemID;
                            }
                          }

                          /* for (var i = 0; i < arrayInventarioList?.length;i++) {
                            if (arrayInventarioList[i]?.producto == item?.uid) {
                              valorCantidad = arrayInventarioList[i]?.cantidadProducto;
                              valorUnidad = arrayInventarioList[i]?.unidad;
                              existeProducto = true
                            }
                          } */

                          return (
                            <>
                              <input
                                type="checkbox"
                                name={item?.uid}
                                id={item?.uid}
                                className="checkbox-input"
                                onChange={(e) => {
                                  guardarSeleccion(e, item?.uid);
                                }}
                                checked={
                                  productoChecked == item?.uid ||
                                  existeProducto == true
                                    ? true
                                    : false
                                }
                              />
                              <label for={item?.uid} className="checkbox-label">
                                <div className="checkbox-text">
                                  <p className="checkbox-text--title">
                                    {item?.nombre}
                                  </p>
                                  <img
                                    className="imgProductoCheckbox"
                                    src={item?.img}
                                    alt="Foto Del Producto"
                                  ></img>
                                  <p className="checkbox-text--description">
                                    <span className="seleccionarProducto">
                                      Seleccionar producto
                                    </span>
                                    {/* <span className="selecccionado">
                                      Precio: $ {formatNumber(item?.precio)} |
                                      Unidad: {valorUnidad ? valorUnidad : item?.unidad}
                                    </span>
                                    <br />
                                    <span className="selecccionado">
                                      {puntoSeleccionado?.nomPunto
                                        ? puntoSeleccionado?.nomPunto
                                        : "No Hay Punto Seleccionado"}
                                    </span> */}
                                  </p>

                                  <div className="inputsSelect">
                                    {productoChecked == item?.uid ||
                                    existeProducto == true ? (
                                      <>
                                       {/*  <div className="inputDivCard">
                                          <input
                                            disabled={
                                              productoChecked == item?.uid
                                                ? false
                                                : true
                                            }
                                            type="text"
                                            placeholder={"Ingresar La Cantida"}
                                          ></input>
                                        </div> */}

                                        {/* <div className="mt-3">
                                      
                                      {
                                        existeProducto ?
                                       <>
                                        
                                        <button className="btn btn-danger mx-2" onClick={()=>{eliminarProductoList(item?.uid)}}>Eliminar</button>
                                       </>
                                        : 
                                        <button  className="btn btn-success mx-2" onClick={()=>{guardarArrayDatos(item?.uid, item?.precio, item?.unidad, item?.nombre)}}>Guardar</button>
                                      }
                                    </div> */}
                                      </>
                                    ) : null}
                                  </div>
                                </div>
                              </label>
                            </>
                          );
                        })}
                      </div>
                      <div>
                        <button className="btn btn-success">
                          Guardar y Enviar
                        </button>
                      </div>
                    </div>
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

const mapStateToProps = (state) => ({
  punto: state.puntosReducer,
  productos: state.productosConsorcioReducer,
});

export default connect(mapStateToProps, {
  mostrarProductosVerduras,
  mostrarPunto,
})(AgregarInventarioV2);
