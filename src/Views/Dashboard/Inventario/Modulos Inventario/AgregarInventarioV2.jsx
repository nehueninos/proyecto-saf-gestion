import React, { useEffect, useState, useRef } from "react";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import "./Style Inventario/AgregarInventarioV2.css";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import {
  crearInventario,
  limpiarInventario,
} from "../../../../Redux/Actions/inventario.action";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { Field, Form, Formik } from "formik";
import * as yup from "yup";
import { mostrarPunto } from "../../../../Redux/Actions/puntos.action.js";
import { mostrarProductos } from "../../../../Redux/Actions/productos.action.js";
import { Link, Redirect, useHistory } from "react-router-dom";
import MensajeErrorInput from "../../../../Components/Layouts/Alertas/MensajeErrorInput";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import Paginacion from "../../../../Components/Layouts/Paginacion/Paginacion";
import { formatNumber } from "../../../../Components/Helpers/formatoNumero";
import ModalVerLista from "./ModalVerLista";
import axios from "axios";
import { getDistribuidores } from "../../../../Redux/Actions/distribuidores.action";
import imgDistribuidor from "../../../../Components/Assets/Images/Icons/distribuidores.png"
import imgCaja from "../../../../Components/Assets/Images/Icons/CajaVacia.png";

const AgregarInventarioV2 = ({
  crearInventario,
  limpiarInventario,
  mostrarPunto,
  mostrarProductos,
  producto: { productos, loading, totalProductos, totalPaginas },
  punto: { puntos },
  getDistribuidores,
  distribuidor: { distribuidores }
}) => {

  useEffect(() => {
    mostrarProductos(limit, skip);
    mostrarPunto();
    getDistribuidores();
  }, []);

   //Funcion para mostrar los productos de un distribuidor en especifico.
   const [dataProductos, setDataProductos] = useState();
   const [idDistribuidor, setIdDistribuidor] = useState("")
   const [nombreDistribuidor, setNombreDistribuidor] = useState("")
   const [loaderProducto, setIsLoaderProducto] = useState(false)
   const consultarProductos = async (id, nombre) =>{
    setIsLoaderProducto(true)
 
      if(id){
        setNombreDistribuidor(nombre)
        setIdDistribuidor(id)

        const res = await axios.get(`https://soberaniabackend.onrender.com/api/ver-producto-distribuidor-todos/${id}`)
         setDataProductos(res.data)
         setIsLoaderProducto(false)
      }
  }
console.log(dataProductos)

  const [limit, setLimit] = useState(4);
  const [skip, setSkip] = useState(0);
  const [nroPagina, setNroPagina] = useState(1);

  const [puntoSeleccionado, setPuntoSeleccionado] = useState("");
  const [puntosArray, setPuntosArray] = useState([]);

  const [inputSeleccionadosArray, setInputSeleccionadosArray] = useState([]);

 

  useEffect(() => {
    if (puntosArray.length == 0) {
      setPuntosArray(puntos);
    }
  }, [puntos]);
  useEffect(() => {
    //console.log(skip)
    //console.log(totalProductos)
    if (totalProductos) {
      if (skip >= totalProductos) {
        setSkip(skip - limit);
        setNroPagina(nroPagina - 1);
      } else {
        mostrarProductos(limit, skip);
      }
    }
  }, [skip]);

 /*  const cambiarPagina = (e, page) => {
    setNroPagina(page);
    setSkip(totalPaginas[page - 1]);
  };
 */
  var productosMarcados = [
    {
      itemID: "646b560d91ef520be682ad7a",
    },
  ];
  //console.log(puntoSeleccionado);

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

  const eliminarProductoList = async ( itemID ) =>{
    /* console.log(itemID) */
    const remove = await removeIndexInventario(arrayInventarioList, itemID);
    // console.log(remove)
    const list = arrayInventarioList;
    list.splice(remove, 1);
    setInputSeleccionadosArray([...list]);

   /*  console.log(arrayInventarioList); */
  }

  const removeIndex = (list, value) => {
    for (let i = 0; i < list.length; i++) {
     /*  console.log(list) */
      if (list[i].itemID === value) {
      /*   console.log(list) */
        return i;
      }
    }
  };

  const removeIndexInventario = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      //console.log(list)
      if (list[i].producto === value) {
       // console.log(list)
        return i;
      }
    }
  };

  const [datosInput, setDatosInput] = useState("");
  const [arrayInventarioList, setInventarioList] = useState([]);
  const [inputUnidad, setInputUnidad] = useState(null)
  const guardarArrayDatos = (idProducto, precio, unidad, productoNombre) => {
    setInventarioList([
      ...arrayInventarioList,
      {
        producto: idProducto,
        nombreProducto: productoNombre,
        unidad: inputUnidad ? inputUnidad : unidad,
        cantidadProducto: datosInput,
        precio: precio
      },
    ]);
  };

  const [listaDistProductos, setListaDistProductos] = useState([])
  const confirmarStock = () => {
    
    setListaDistProductos([
      ...listaDistProductos,
      {
        distribuidor: idDistribuidor,
        nombre: nombreDistribuidor,
        listaInv: arrayInventarioList
      },
    ]);

    setInventarioList([])
    /* console.log(test) */
   /*  crearInventario({
      productos: arrayInventarioList,
    }); */
    //history.goBack()
  };

  /* console.log(listaDistProductos) */


  const [mostrarModal, setMostrarModal] = useState(false)
  const [dataModal, setDataModal] = useState([])
  const abrirModal = (valor) => {
    setMostrarModal(valor)
    setDataModal(listaDistProductos)
  }

  const [distribuidorCompletado, setDistribuidorCompletado] = useState(false);

  useEffect(() => {
    const obj = listaDistProductos.filter(
      (item) => item.distribuidor === idDistribuidor
    );
    /*  console.log(obj) */
    if (obj.length > 0) {
      setDistribuidorCompletado(true);
    } else {
      setDistribuidorCompletado(false);
    }
  }, [idDistribuidor]);

  const finalizarInventario = async () => {

    let obj = {
      destino: puntoSeleccionado.idPunto,
      producto: listaDistProductos
    }

    console.log(obj)
  }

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
                        <Link to="/inventario">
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
                        AGREGAR NUEVO INVENTARIO
                      </h2>

                      <h6>Seleccionar Punto Fijo</h6>

                      {puntosArray?.length > 0 ? (
                    <div className="row py-2">
                      {
                          puntosArray?.map((punto) => {
                            if (
                              punto?.mostrarPunto == true
                            ) {
                              return(
                                <div className="col-md-3 mb-3">
                                  {
                                    puntoSeleccionado?.idPunto == punto.uid ?
                                    <button
                                        /* disabled={listaCreada} */
                                        type="button"
                                        className="btn btn-success btn-icon-text"
                                        onClick={() => {
                                          setPuntoSeleccionado({idPunto: punto?.uid, nomPunto: punto?.nombre});
                                        }}
                                      >
                                        <i className="ti-check"> </i>
                                        { punto?.tipo == "PuntoBarrio" /* || punto?.tipo == "PuntoInterior" */ ? punto?.barrio : punto?.nombre}
                                      </button>
                                      :
                                      <button
                                        /* disabled={listaCreada} */
                                        type="button"
                                        className="btn btn-info btn-icon-text"
                                        onClick={() => {
                                          setPuntoSeleccionado({idPunto: punto?.uid, nomPunto: punto?.nombre});
                                        }}
                                      >
                                        <i className="ti-truck"> </i>
                                        { punto?.tipo == "PuntoBarrio" /* || punto?.tipo == "PuntoInterior" */ ? punto?.barrio : punto?.nombre}
                                      </button>
                                  }
                                </div>
                              )
                            }

                        
                      })}
                    </div>
                  ) : (
                    <div align="center">
                      <Spinner />
                    </div>
                  )}

                      <hr />
                      <div class="mb-3">
                                  <label className="form-label">
                                    Seleccione un Distribuidor
                                  </label>
                                  <div className="content-select-inventario">
                                  <select
                                    className="form-select"
                                    name="distribuidor"
                                    defaultValue=""
                                  >
                                    <option disabled value="">
                                      Seleccionar Distribuidor
                                    </option>
                                    {distribuidores?.map((item) => {
                                      let clseOption = false

                                      

                                      for (var i = 0; i < listaDistProductos?.length;i++) {
                                        if (listaDistProductos[i]?.distribuidor == item?.uid) {
                                          clseOption = true
                                        }
                                      }
                                      return (
                                        <option
                                          key={`producto-${item?.uid}`}
                                          value={item?.uid}
                                          onClick={()=>{consultarProductos(item?.uid, item?.nombre)}}
                                          className={clseOption ? "option-inv-distribuidor" : ""}
                                        >
                                          {item?.nombre}
                                        </option>
                                      );
                                    })}
                                  </select>
                                  </div>
                        </div>
                        <hr/>
                    </div>
                    {
                      distribuidorCompletado ?
                      <div align="center">
                        
                        <img src={imgDistribuidor} alt="IMAGEN" width="100px"/>
                        <p>Distribuidor Completado</p>
                        {/* <button className="btn btn-warning" onClick={()=>{eliminarDistribuidorList(distribuidorSeleccionado)}}>ELIMINAR</button> */}
                        <hr />
                      </div>
                      :
                      <div>
                        {
                          loaderProducto ?
                          <div align="center"><Spinner/></div>
                          :
                          <>
                          {dataProductos?.productos?.length > 0 ? (
                      <div className="containerInputsCheck" align="center">
                        {dataProductos?.productos?.map((item) => {
                          let productoChecked;
                          let valorCantidad = null
                          let valorUnidad = null
                          let existeProducto = false
                         
                          for (var i = 0; i < inputSeleccionadosArray?.length;i++) {
                            if (inputSeleccionadosArray[i]?.itemID == item?.uid) {
                              productoChecked = inputSeleccionadosArray[i]?.itemID;
                            }
                          }

                          for (var i = 0; i < arrayInventarioList?.length;i++) {
                            if (arrayInventarioList[i]?.producto == item?.uid) {
                              valorCantidad = arrayInventarioList[i]?.cantidadProducto;
                              valorUnidad = arrayInventarioList[i]?.unidad;
                              existeProducto = true
                            }
                          }
                         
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
                                  productoChecked == item?.uid || existeProducto == true ? true : false 
                                }
                              />
                              <label for={item?.uid} className="checkbox-label">
                                <div className="checkbox-text">
                                  <p className="checkbox-text--title">
                                    {item?.nombre}
                                  </p>
                                  <img className="imgProductoCheckbox" src={item?.img} alt="Foto Del Producto"></img>
                                  <p className="checkbox-text--description">
                                    <span className="seleccionarProducto">
                                      Seleccionar producto
                                    </span>
                                    <span className="selecccionado">
                                      Precio: $ {formatNumber(item?.precio)} |
                                      Unidad: {valorUnidad ? valorUnidad : item?.unidad}
                                    </span>
                                    <br />
                                    <span className="selecccionado">
                                      {puntoSeleccionado?.nomPunto
                                        ? puntoSeleccionado?.nomPunto
                                        : "No Hay Punto Seleccionado"}
                                    </span>
                                  </p>

                                  <div className="inputsSelect">
                                  {
                                          productoChecked == item?.uid || existeProducto == true
                                          ?
                                   <>
                                    <div className="inputDivCard">
                                      <input
                                        disabled={
                                          productoChecked == item?.uid
                                            ? false
                                            : true
                                        }
                                        value={ valorCantidad}
                                        type="number"
                                        onChange={(e) => {
                                          setDatosInput(e.target.value);
                                        }}
                                        placeholder={
                                          "Ingresar La Cantidad en " +
                                          item?.unidad
                                        }
                                      ></input>
                                    </div>
                                    <div className="selectDivCard">
                                      <select
                                        disabled={
                                          productoChecked == item?.uid
                                            ? false
                                            : true
                                        }
                                     
                                        type="number"
                                        onChange={(e) => {
                                          setInputUnidad(e.target.value);
                                        }}
                                      >
                                        <option value="">Seleccionar Unidad De Medida</option>
                                        <option value="Bolsas">Bolsas</option>
                                        <option value="Paquetes">Paquetes</option>
                                        <option value="Cajas">Cajas</option>
                                      </select>
                                    </div>
                                    <div className="mt-3">
                                      
                                      {
                                        existeProducto ?
                                       <>
                                        
                                        <button className="btn btn-danger mx-2" onClick={()=>{eliminarProductoList(item?.uid)}}>Eliminar</button>
                                       </>
                                        : 
                                        <button  className="btn btn-success mx-2" onClick={()=>{guardarArrayDatos(item?.uid, item?.precio, item?.unidad, item?.nombre)}}>Guardar</button>
                                      }
                                    </div>
                                   </>
                                        :
                                        null}
                                  </div>
                                </div>
                              </label>
                            </>
                          );
                        })}
                      </div>
                    ) : (
                      <div align="center">
                        <img src={imgCaja} width={150}/>
                      </div>
                    )}
                          </>
                        }

                    
                      
                      </div>
                    }
                      {
                        distribuidorCompletado ?
                        <div align="center">
                        
                        <button disabled={puntoSeleccionado ? false : true} className="btn btn-info mx-2" onClick={()=>{abrirModal(!mostrarModal)}}>Ver Lista</button>
                      </div>
                      :
                      <div align="center">
                        <Tooltip title="Guardar Los Productos Y Continuar.." >
                        <button disabled={arrayInventarioList.length > 0 && puntoSeleccionado ? false : true} className="btn btn-success mx-2" onClick={()=>{confirmarStock()}}>Guardar Inventario</button>
                        </Tooltip>
                        <Tooltip title="Ver Resumen De La Lista" >
                        <button disabled={ puntoSeleccionado ? false : true} className="btn btn-info mx-2" onClick={()=>{abrirModal(!mostrarModal)}}>Ver Lista</button>
                        </Tooltip>
                        <Tooltip title="Guardar El Inventario En La Base De Datos" >
                        <button disabled={ listaDistProductos.length > 0 ? false : true} className="btn btn-danger mx-2" onClick={()=>{finalizarInventario()}}>Finalizar Inventario</button>
                        </Tooltip>
                      </div>
                      }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
      <ModalVerLista
      mostrarModal = {mostrarModal}
      abrirModal = {abrirModal}
      data = {dataModal}
      />
    </Container>
  );
};

AgregarInventarioV2.propTypes = {
  crearInventario: PropTypes.func.isRequired,
  limpiarInventario: PropTypes.func.isRequired,
  mostrarPunto: PropTypes.func.isRequired,
  puntos: PropTypes.object.isRequired,
  mostrarProductos: PropTypes.func.isRequired,
  productos: PropTypes.object.isRequired,
  getDistribuidores: PropTypes.func.isRequired,
};

const mapStateToProps = (state) => ({
  punto: state.puntosReducer,
  producto: state.productosReducer,
  distribuidor: state.distribuidoresReducer,
});

export default connect(mapStateToProps, {
  mostrarProductos,
  crearInventario,
  mostrarPunto,
  limpiarInventario,
  getDistribuidores
})(AgregarInventarioV2);
