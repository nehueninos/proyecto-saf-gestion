import React, { useRef, useState } from "react";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import "./StyleParte/AgregarParteDelDia.css";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import {
  getDistribuidores,
  getProductosDistribuidores,
} from "../../../../Redux/Actions/distribuidores.action";
import { useEffect } from "react";
import { formatNumber } from "../../../../Components/Helpers/formatoNumero";

import Spinner from "../../../../Components/Layouts/Spinners/Spinner";

import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";

import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DifferenceIcon from "@mui/icons-material/Difference";
import IconButton from "@mui/material/IconButton";
import "./StyleParte/EditarParte.css";
import ConfirmarParteEdit from "./ConfirmarParteEdit";
const EditarParteDelDia = ({
  getDistribuidores,
  getProductosDistribuidores,
  parte: { parte_dia, loading },
  distribuidor: {
    distribuidores,
    productos_distribuidores,
    cantidad_productos_distribuidores,
  },
}) => {
  useEffect(() => {
    getDistribuidores();
    getProductosDistribuidores();
  }, []);

  
  const [memoriaParte, setMemoriaParte] = useState(parte_dia)
  const [nuevaListaDis, setNuevaListaDis] = useState([]);
  const [semanaParte, setSemanaParte] = useState(memoriaParte?.nroSemana)
  const [distribuidoresVista, setDistribuidoresVista] = useState(
    memoriaParte?.distribuidor
  );
  useEffect(() => {
    if (memoriaParte?.distribuidor.length > 0) {
      let arrayDisDB = [];
      for (var i = 0; i < memoriaParte?.distribuidor?.length; i++) {
        let item = memoriaParte?.distribuidor[i];
        /* console.log(item) */
        let sumTotal = 0;
        if (item?.totalVendidoStock) {
          sumTotal = item?.totalVendidoStock;
        } else {
          for (var x = 0; x < item?.stock?.length; x++) {
            /* console.log(productosList[x]) */
            sumTotal = sumTotal + item?.stock[x]?.totalRecaudado;
          }
        }

        let nuevoObjDis = {
          nombre: item?.nombre?._id,
          nota: item?.nota,
          stock: item?.stock,
          prodmasvendido: item?.prodmasvendido?._id,
          totalVendidoStock: sumTotal,
          recaudacionRetirada: item?.recaudacionRetirada || false
        };
        arrayDisDB.push(nuevoObjDis);
      }

      setNuevaListaDis(arrayDisDB);
    }
  }, [memoriaParte?.distribuidor]);
  const [inputTotalCaja, setInputTotalCaja] = useState(memoriaParte?.totalEnCaja);
  const [verInputTC, setVerInputTC] = useState(false);
  const [inputCambioInicial, setInputCambioInicial] = useState(
    memoriaParte?.cambioInicial
  );
  const [verInputCI, setVerInputCI] = useState(false);

  const [listaNuevosProductos, setListaNuevosProductos] = useState([]);
  const [listaNuevosProductosVista, setListaNuevosProductosVista] = useState(
    []
  );
  const [stockList, setStockList] = useState([]);
  const [nuevoStockProductos, setNuevoStockProductos] = useState([]);
  const [distribuidorSeleccionado, setDistribuidorSeleccionado] =
    useState(null);
  //Funcion para mostrar los productos de un distribuidor en especifico.
  const consultarProductos = async (id) => {
    if (id) {
      await getProductosDistribuidores(id);
    }
  };

  const [valorNotaInput, setValorNotaInput] = useState("");
  const [valorRecaudacionRetirada, setValorRecaudacionRetirada] =
    useState(false);
  const mostrarProductosDistribuidor = (
    id,
    stockProductos,
    recaudacionRetiradaDis,
    notaDistribuidor
  ) => {
    setInputIndexEdit(null);
    setDistribuidorSeleccionado(id);
    setListaNuevosProductos([]);
    setListaNuevosProductosVista([]);
    setValorNotaInput(notaDistribuidor);
    setValorRecaudacionRetirada(recaudacionRetiradaDis);
    if (stockProductos?.length > 0) {
      /* console.log(stockProductos?.length) */
      setStockList(stockProductos);
      setNuevoStockProductos([]);
    } else {
      /* console.info("No hay Datos") */
      consultarProductos(id);
    }
  };

  useEffect(() => {
    if (cantidad_productos_distribuidores > 0) {
      setNuevoStockProductos(productos_distribuidores);
      setStockList([]);
    }
  }, [productos_distribuidores]);

  const [inputIndexEdit, setInputIndexEdit] = useState(null);
  const [nuevoValorStockInicial, setNuevoValorStockInicial] = useState(0);
  const [nuevoValorStockFinal, setNuevoValorStockFinal] = useState(0);
  const [nuevoValorUnidad, setNuevoValorUnidad] = useState(null);
  const [nuevoValorRecaudadoInput, setNuevoValorRecaudadoInput] =
    useState(null);

  const modificarValores = (item, index, nombre) => {
    /* console.log(item) */
    setInputIndexEdit(index);
    setNuevoValorStockFinal(item?.stockFinal);
    setNuevoValorStockInicial(item?.stockInicial);
    setNuevoValorUnidad(item?.unidadProducto);
    setNuevoValorRecaudadoInput(item?.totalRecaudado);
  };

  const guardarNuevoValores = (item, index, unidadM, nombre) => {
    const stockTotal = parseInt(nuevoValorStockInicial - nuevoValorStockFinal);
    /* console.log(nuevoValorStockInicial) */
    let recaudado = 0;
    /* console.log(recaudadoEdit) */

    
      recaudado = item?.precioProducto * stockTotal;
    

    

    console.log("Unidad Default: ", unidadM);
    console.log("UnidadNueva: ", nuevoValorUnidad);
    console.log("Calculo: ", recaudado)
    console.log("=========");

    let nuevoDatoVista = {
      producto: item?.producto,
      stockInicial: parseInt(nuevoValorStockInicial),
      stockFinal: parseInt(nuevoValorStockFinal),
      precioProducto: item?.precioProducto,
      totalvendido: stockTotal,
      totalRecaudado: recaudado,
      unidadProducto: nuevoValorUnidad == null ? unidadM : nuevoValorUnidad,
    };

    stockList[index] = nuevoDatoVista;
    setInputIndexEdit(null);
    setNuevoValorStockFinal(0);
    setNuevoValorStockInicial(0);
    setNuevoValorUnidad(null);
    setNuevoValorRecaudadoInput(null);
    /* console.log(nuevoDato) */
  };

  const [isLoadingActualizacion, setIsLoadingActualizacion] = useState(false)
  const actualizarDistribuidor = async () => {
    setIsLoadingActualizacion(true)
    const index = await obtenerIndex(nuevaListaDis, distribuidorSeleccionado);
    const index2 = await obtenerIndex(distribuidoresVista, distribuidorSeleccionado);
     console.log(distribuidoresVista[index2])

    var productoMasVendido = -1;
    var idProducto = "";
    var nombreProducto = "";
    /* console.log(stockList) */
    for (var i = 0; i < stockList?.length; i++) {
      /* console.log(stockList[i]) */
      let stockTotal = stockList[i].stockInicial - stockList[i].stockFinal;

      if (stockTotal > productoMasVendido) {
        productoMasVendido = stockTotal;
        idProducto = stockList[i].producto?._id;
        nombreProducto = stockList[i].producto?.nombre;
      }
    }

    let sumTotal = 0;
    for (var x = 0; x < stockList?.length; x++) {
      /* console.log(productosList[x]) */
      sumTotal = sumTotal + stockList[x].totalRecaudado;
    }

    /* console.log(stockList) */
    let arrayStockDB = [];
    for (var i = 0; i < stockList?.length; i++) {
      let totalVendido = 0;
      if (stockList[i]?.totalvendido) {
        totalVendido = stockList[i]?.totalvendido;
      } else {
        totalVendido = stockList[i]?.stockInicial - stockList[i]?.stockFinal;
      }

      let nuevoObj = {
        producto: stockList[i]?.producto?._id,
        productoNombre: stockList[i]?.producto?.nombre,
        stockInicial: stockList[i]?.stockInicial,
        stockFinal: stockList[i]?.stockFinal,
        precioProducto: stockList[i]?.precioProducto,
        totalvendido: totalVendido,
        totalRecaudado: stockList[i]?.totalRecaudado,
        unidadProducto: stockList[i]?.unidadProducto,
      };
      arrayStockDB.push(nuevoObj);
    }

    let prodmasvendidoObj = {
      _id: idProducto,
      nombre: nombreProducto,
    };
    /* console.log(nuevaListaDis[index]) */
    let nombreDis = {
      _id: distribuidorSeleccionado,
      nombre: nuevaListaDis[index]?.nombre?.nombre,
    };

    /* console.log(nombreDis) */

    let nuevoDisvista = {
      nombre: nombreDis,
      nota: valorNotaInput,
      /* familiasParticipantes: inputNroFamilias, */
      stock: stockList,
      prodmasvendido: prodmasvendidoObj,
      totalVendidoStock: sumTotal,
      recaudacionRetirada: valorRecaudacionRetirada
    };

    let nuevoDisDB = {
      nombre: distribuidorSeleccionado,
      nota: valorNotaInput,
      /* familiasParticipantes: inputNroFamilias, */
      stock: arrayStockDB,
      prodmasvendido: idProducto,
      totalVendidoStock: sumTotal,
      recaudacionRetirada: valorRecaudacionRetirada
    };

    /*  console.log(nuevoDisDB);
    console.log("=====");
    console.log(nuevoDisvista); */

    /*  console.log(nuevaListaDis[index]);
    console.log("=====");
    console.log(nuevoDisDB);
 */
    nuevaListaDis[index] = nuevoDisDB;
    distribuidoresVista[index2] = nuevoDisvista
    setIsLoadingActualizacion(false)
    /*console.log(nuevaListaDis)*/
  };

  const registrarNuevoProducto = (item) => {
    /*  console.log(item) */
    const stockTotal = parseInt(nuevoValorStockInicial - nuevoValorStockFinal);
    let recaudado = 0;

    console.log(nuevoValorRecaudadoInput);
    if (nuevoValorRecaudadoInput > 0) {
      recaudado = parseInt(nuevoValorRecaudadoInput);
    } else {
      recaudado = item?.precio * stockTotal;
    }

    let objProducto = {
      _id: item?.uid,
      img: item?.img,
      listaInventario: item?.listaInventario,
      listaParteDia: item?.listaParte,
      nombre: item?.nombre,
      totalEdit: item?.totalEdit,
    };

    setListaNuevosProductosVista([
      ...listaNuevosProductosVista,
      {
        producto: objProducto,
        stockInicial: parseInt(nuevoValorStockInicial),
        stockFinal: parseInt(nuevoValorStockFinal),
        precioProducto: item?.precio,
        totalRecaudado: recaudado,
        totalvendido: stockTotal,
        unidadProducto: nuevoValorUnidad,
      },
    ]);

    /* console.log(item) */
    setListaNuevosProductos([
      ...listaNuevosProductos,
      {
        producto: item?.uid,
        stockInicial: parseInt(nuevoValorStockInicial),
        stockFinal: parseInt(nuevoValorStockFinal),
        precioProducto: item?.precio,
        totalRecaudado: recaudado,
        totalvendido: stockTotal,
        unidadProducto: nuevoValorUnidad,
      },
    ]);

    setNuevoValorRecaudadoInput(null);
    setInputIndexEdit(null);
    setNuevoValorStockFinal(0);
    setNuevoValorStockInicial(0);
    setNuevoValorUnidad(null);
  };

  const registrarNuevoDistribuidor = async () => {
    var productoMasVendido = -1;
    var idProducto = "";
    var nombreProducto = "";

    for (var i = 0; i < listaNuevosProductosVista?.length; i++) {
      //console.log("nro: ", i)
      if (listaNuevosProductosVista[i]?.totalvendido > productoMasVendido) {
        productoMasVendido = listaNuevosProductosVista[i]?.totalvendido;
        idProducto = listaNuevosProductosVista[i]?.producto?._id;
        nombreProducto = listaNuevosProductosVista[i]?.producto?.nombre;
      }
    }

    let sumTotal = 0;
    for (var x = 0; x < listaNuevosProductos?.length; x++) {
      /* console.log(productosList[x]) */
      sumTotal = sumTotal + listaNuevosProductos[x].totalRecaudado;
    }

    let nuevoDi = {
      nombre: distribuidorSeleccionado,
      nota: valorNotaInput,
      stock: listaNuevosProductos,
      prodmasvendido: idProducto,
      totalVendidoStock: sumTotal,
      recaudacionRetirada: valorRecaudacionRetirada,
    };

    let objNomDis = {
      _id: distribuidorSeleccionado,
      nombre: "Distribuidor",
    };

    let objProductoVendido = {
      _id: idProducto,
      nombre: nombreProducto,
    };

    let nuevoDiVista = {
      nombre: objNomDis,
      nota: valorNotaInput,
      stock: listaNuevosProductosVista,
      prodmasvendido: objProductoVendido,
      totalVendidoStock: sumTotal,
      recaudacionRetirada: valorRecaudacionRetirada,
    };

    /* listaNuevosProductosVista */

    const index = await obtenerIndex(nuevaListaDis, distribuidorSeleccionado);
    /* console.log(index); */
    if (index == undefined) {
      setNuevaListaDis([...nuevaListaDis, nuevoDi]);
    }
    setDistribuidoresVista([...distribuidoresVista, nuevoDiVista]);

    /* console.log(nuevoDiVista) */
  };

  const [nuevoParte, setNuevoParte] = useState([]);
  const almacenarParte = (e) => {
    e.preventDefault()
    const fechaActual = new Date();
    let recFinal = 0;

    for (let i = 0; i < nuevaListaDis.length; i++) {
      /* console.log(listDistribuidores[i]) */
      let listaS = nuevaListaDis[i].stock;
      for (let x = 0; x < listaS.length; x++) {
        /* console.log(listaS[x].totalRecaudado); */
        if(nuevaListaDis[i].recaudacionRetirada == false){
          recFinal = recFinal + listaS[x].totalRecaudado;
        }
       
      }
    }

    setNuevoParte({
      uid: memoriaParte?.uid,
      fecha: memoriaParte?.fecha,
      cambioInicial: inputCambioInicial,
      totalEnCaja: inputTotalCaja,
      distribuidor: nuevaListaDis,
      recaudacionTotal: recFinal,
      ubicacion: memoriaParte?.ubicacion?._id,
      ubicacionText: memoriaParte?.ubicacion?.nombre,
      nroSemana: semanaParte
    });

    /* console.log(nuevoParte) */
  };

  const obtenerIndex = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      if (list[i].nombre == value) {
        return i;
      }
    }
  };

  /* console.log(parte_dia) */
  const [fechaDelParte, setFechaDelParte] = useState("")
  useEffect(() => {
    /* console.log(nuevoParte); */
    if(memoriaParte?.fecha){
      let fecha = new Date(memoriaParte?.fecha)
      let fechafor = fecha.toLocaleDateString("es-ES")
      setFechaDelParte(fechafor)
    }
  }, [memoriaParte]);

  const[mostrarInputNota, setMostrarInputNota] = useState(false)

  /* console.log(distribuidoresVista) */

  /* console.log(cantidad_productos_distribuidores) */

  
  
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                  <Link to="/parte-del-dia">
                    <button
                      type="button"
                      className="btn btn-inverse-success btn-icon"
                    >
                      <i className="ti-arrow-left"></i>
                    </button>
                  </Link>
                </div>

                <div className="container " align="center">
                  <div>
                    <h4>Parte Dia {fechaDelParte}</h4>
                      <h5>Semana Del Parte</h5>
                      <button 
                      className=
                      {
                        semanaParte == "1" ?
                        "btn btn-success btn-icon-text text-white btn-sm cambioInicial mx-1"
                        :
                        "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      }
                      onClick={()=>{setSemanaParte("1")}}
                      >  
                        Semana 1
                      </button>
                      <button 
                      className=
                      {
                        semanaParte == "2" ?
                        "btn btn-success btn-icon-text text-white btn-sm cambioInicial mx-1"
                        :
                        "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      }
                      onClick={()=>{setSemanaParte("2")}}
                      >  
                        Semana 2
                      </button>
                      <button 
                      className=
                      {
                        semanaParte == "3" ?
                        "btn btn-success btn-icon-text text-white btn-sm cambioInicial mx-1"
                        :
                        "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      }
                      onClick={()=>{setSemanaParte("3")}}
                      >  
                        Semana 3
                      </button>
                      <button 
                      className=
                      {
                        semanaParte == "4" ?
                        "btn btn-success btn-icon-text text-white btn-sm cambioInicial mx-1"
                        :
                        "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      }
                      onClick={()=>{setSemanaParte("4")}}
                      >  
                        Semana 4
                      </button>
                      <button 
                      className=
                      {
                        semanaParte == "5" ?
                        "btn btn-success btn-icon-text text-white btn-sm cambioInicial mx-1"
                        :
                        "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      }
                      onClick={()=>{setSemanaParte("5")}}
                      >  
                        Semana 5
                      </button>
                      
                  </div>
                  <hr/>
                  <div>
                    <h5>
                      Encargado: {memoriaParte?.usuario?.nombre}{" "}
                      {memoriaParte?.usuario?.apellido}
                    </h5>
                    <h5>
                      {memoriaParte?.ubicacion?.tipo == "PuntoFijo" ? (
                        <b className="nombrePunto">
                          {memoriaParte?.ubicacion?.nombre}
                        </b>
                      ) : (
                        <b className="nombrePunto">
                          {memoriaParte?.ubicacion?.barrio}
                        </b>
                      )}
                    </h5>
                    {/* setInputTotalCaja */}
                    <Tooltip
                      title={"Cambio Inicial: " + inputCambioInicial}
                    >
                      <button
                        className={
                          verInputCI
                            ? "btn btn-info btn-icon-text text-white btn-sm cambioInicial mx-1"
                            : "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                        }
                        onClick={() => {
                          setVerInputCI(!verInputCI), setVerInputTC(false);
                        }}
                      >
                        Cambio Inicial
                      </button>
                    </Tooltip>
                    <Tooltip title={"Total En Caja: " + inputTotalCaja}>
                      <button
                        className={
                          verInputTC
                            ? "btn btn-info btn-icon-text text-white btn-sm cambioInicial mx-1"
                            : "btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                        }
                        onClick={() => {
                          setVerInputTC(!verInputTC), setVerInputCI(false);
                        }}
                      >
                        Total En Caja
                      </button>
                    </Tooltip>

                    {verInputTC == true ? (
                      <div className="my-2">
                        <div>
                          <label className="form-label">Total En Caja</label>
                          <div className="inputEditParte">
                            <input
                              type="number"
                              className=""
                              name="totalCaja"
                              onChange={(e) => {
                                setInputTotalCaja(e.target.value);
                              }}
                              placeholder="Por favor ingrese el total de caja"
                              value={inputTotalCaja}
                            />
                          </div>
                        </div>
                      </div>
                    ) : null}
                    {verInputCI == true ? (
                      <div className="my-2">
                        <div>
                          <label className="form-label">Cambio Inicial</label>
                          <div className="inputEditParte">
                            <input
                              type="text"
                              className=""
                              name="cambioInicial"
                              onChange={(e) => {
                                setInputCambioInicial(e.target.value);
                              }}
                              placeholder="Por favor ingrese el cambio inicial"
                              value={inputCambioInicial}
                            />
                          </div>
                        </div>
                      </div>
                    ) : null}
                    <hr />
                  </div>
                  {distribuidores?.length > 0 ? (
                    <div className="row py-2">
                      {distribuidores?.map((distribuidor) => {
                        /* console.log(distribuidoresVista) */
                        /* console.log(distribuidor) */
                        let distribuidorCompleto = false;
                        let cantidadProductos = 0;
                        let stockProductos = null;
                        let notaDistribuidor = "";
                        let recaudacionRetiradaDis = false;
                        /*console.log()*/
                        for (var i = 0; i < distribuidoresVista?.length; i++) {
                          /* console.log(distribuidoresVista) */
                          /* console.log(parte_dia?.distribuidor[i]?.nombre?._id) */
                          if (
                            distribuidoresVista[i]?.nombre?._id ==
                            distribuidor?.uid
                          ) {
                            /* console.log(distribuidoresVista[i]) */
                            distribuidorCompleto = true;
                            cantidadProductos =
                              distribuidoresVista[i]?.stock?.length;
                            stockProductos = distribuidoresVista[i]?.stock;
                            recaudacionRetiradaDis =
                              distribuidoresVista[i]?.recaudacionRetirada;
                            notaDistribuidor = distribuidoresVista[i]?.nota;
                          }
                        }

                        /* 
                        if(nuevaListaDis[i]?.nombre == distribuidor?.uid){
                            console.log("x")
                            distribuidorCompleto = true;
                            cantidadProductos = nuevaListaDis[i]?.stock?.length;
                            stockProductos = nuevaListaDis[i]?.stock;
                          }
                        */
                        /* console.log(distribuidor) */
                        return (
                          <div
                            className="col-md-3 mb-3"
                            key={distribuidor?.uid}
                          >
                            {distribuidorCompleto == true ? (
                              <Tooltip
                                title={
                                  cantidadProductos + " Producto/s Cargado/s"
                                }
                              >
                                <button
                                  type="button"
                                  className="btn btn-info btn-icon-text"
                                  onClick={() => {
                                    mostrarProductosDistribuidor(
                                      distribuidor?.uid,
                                      stockProductos,
                                      recaudacionRetiradaDis,
                                      notaDistribuidor
                                    );
                                  }}
                                >
                                  <i className="ti-check"> </i>
                                  {distribuidor?.nombre}
                                </button>
                              </Tooltip>
                            ) : (
                              <Tooltip title={"Distribuidor Sin Completar"}>
                                <button
                                  type="button"
                                  className="btn btn-outline-success btn-icon-text"
                                  onClick={() => {
                                    mostrarProductosDistribuidor(
                                      distribuidor?.uid,
                                      stockProductos,
                                      recaudacionRetiradaDis,
                                      notaDistribuidor
                                    );
                                  }}
                                >
                                  <i className="ti-user"> </i>
                                  {distribuidor?.nombre}
                                </button>
                              </Tooltip>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div align="center">
                      <Spinner />
                    </div>
                  )}
                </div>

                <hr />
                {/* Productos De Distribuidores Completados */}

                {
                  isLoadingActualizacion == true ? <Spinner/>
                   :
                   <div className="container mt-5">
                  <div align="center" className="my-2">
                    {stockList?.length > 0 ? (
                      <div>
                        <Tooltip
                          title={
                            valorRecaudacionRetirada == true
                              ? "[Activado] Si desactivas la opción la recaudación se volverá a sumar al total.."
                              : "[Desactivado] Si activas la opción la recaudación no se sumará al total."
                          }
                          arrow
                          placement="right"
                        >
                          <button
                            className={
                              valorRecaudacionRetirada == true
                                ? "btn btn-success btn-icon-text text-white btn-sm textoNota"
                                : "btn btn-dark btn-icon-text text-white btn-sm textoNota"
                            }
                            onClick={() => {
                              setValorRecaudacionRetirada(
                                !valorRecaudacionRetirada
                              );
                            }}
                          >
                            <i className="ti-email"> </i>Recaudacion Retirada
                          </button>
                        </Tooltip>
                      </div>
                    ) : null}
                  </div>

                  <div align="center">
                    {stockList?.length > 0 ? (
                      <div>
                        <Tooltip
                          title={valorNotaInput}
                          arrow
                          placement="right"
                        >
                          <button
                            className={mostrarInputNota == true ? "btn btn-success btn-icon-text text-white btn-sm textoNota" : "btn btn-dark btn-icon-text text-white btn-sm textoNota"}
                            onClick={() => {
                              setMostrarInputNota(!mostrarInputNota);
                          }}
                          >
                            <i className="ti-clipboard"> </i>Agregar Nota
                          </button>
                        </Tooltip>
                          {
                            mostrarInputNota == true ?
                            <div className="inputEditParte my-2">
                              <textarea
                              value={valorNotaInput}
                              onChange={(e)=>{setValorNotaInput(e.target.value)}}
                              rows="4"
                              >
                                
                                </textarea>
                            </div>
                        : null
                          }
                        
                      </div>
                    ) : null}
                  </div>

                  <div className="my-3">
                    {stockList?.length > 0 ? (
                      <div className="row">
                        {stockList?.map((item, index) => {
                          /* console.log(stockList) */
                          let valueStockInicial = 0;
                          let valueStockFinal = 0;
                          let valueStockRecaudado = 0;
                          let valueUnidad = "";

                          valueStockInicial = item?.stockInicial;
                          valueStockFinal = item?.stockFinal;
                          valueStockRecaudado = item?.totalRecaudado;
                          valueUnidad = item?.unidadProducto;

                          if (
                            item?.producto?.listaInventario == true ||
                            item?.listaInventario == true
                          ) {
                            return (
                              <div className="tarjetaProductoDistribuidor col-md-4">
                                {item?.producto?.totalEdit == true ||
                                item?.totalEdit == true ? (
                                  <div className="card p-3">
                                    <div className="d-flex flex-row mb-3">
                                      <img
                                        src={item?.producto?.img}
                                        className="ImgPortadaProducto"
                                      />
                                      <div className="d-flex flex-column ml-2">
                                        <span>{item?.producto?.nombre}</span>
                                        <span
                                          className="text-black-50"
                                          style={{ color: "green" }}
                                        >
                                          Precio:{" "}
                                          <strong>
                                            $
                                            {formatNumber(item?.precioProducto)}
                                          </strong>
                                        </span>
                                        <span className="ratings ">
                                          Unidad{" "}
                                          {inputIndexEdit == index ? (
                                            <select
                                              className="unidadProductoInput"
                                              value={nuevoValorUnidad}
                                              defaultValue={nuevoValorUnidad}
                                              onChange={(e) => {
                                                setNuevoValorUnidad(
                                                  e.target.value
                                                );
                                              }}
                                            >
                                              <option
                                                disabled
                                                selected
                                                value=""
                                              >
                                                Seleccionar
                                              </option>
                                              <option value="Bolsitas">
                                                Bolsitas
                                              </option>
                                              <option value="Paquetes">
                                                Paquetes
                                              </option>
                                              <option value="Cajas">
                                                Cajas
                                              </option>
                                              <option value="KG">KG</option>
                                              <option value="UN">UN</option>
                                              <option value="Litros">
                                                Litros
                                              </option>
                                              <option value="Otros">
                                                Otro
                                              </option>
                                            </select>
                                          ) : (
                                            valueUnidad
                                          )}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="formularioStockProducto">
                                      <form
                                        id="formAuthentication"
                                        className="form-group"
                                      >
                                        <hr />
                                        <div className="form-row">
                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Inicial
                                            </p>
                                            {inputIndexEdit == index ? (
                                              <input
                                                type="number"
                                                name="stockInicial"
                                                placeholder={
                                                  nuevoValorStockInicial
                                                }
                                                defaultValue={
                                                  nuevoValorStockInicial
                                                }
                                                onChange={(e) => {
                                                  setNuevoValorStockInicial(
                                                    e.target.value
                                                  );
                                                }}
                                              />
                                            ) : (
                                              <h6>{valueStockInicial}</h6>
                                            )}
                                          </div>

                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Final
                                            </p>
                                            {inputIndexEdit == index ? (
                                              <input
                                                type="number"
                                                name="stockFinal"
                                                placeholder={
                                                  nuevoValorStockFinal
                                                }
                                                defaultValue={
                                                  nuevoValorStockFinal
                                                }
                                                onChange={(e) => {
                                                  setNuevoValorStockFinal(
                                                    e.target.value
                                                  );
                                                }}
                                              />
                                            ) : (
                                              <h6>{valueStockFinal}</h6>
                                            )}
                                          </div>

                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              $ Recaudado
                                            </p>
                                            {inputIndexEdit == index ? (
                                              <input
                                                name="stockTotalRecaudado"
                                                placeholder={
                                                  nuevoValorRecaudadoInput
                                                }
                                                defaultValue={
                                                  nuevoValorRecaudadoInput
                                                }
                                                onChange={(e) => {
                                                  setNuevoValorRecaudadoInput(
                                                    e.target.value
                                                  );
                                                }}
                                              />
                                            ) : (
                                              <h6>{valueStockRecaudado}</h6>
                                            )}
                                          </div>
                                        </div>
                                      </form>
                                    </div>

                                    <div className="d-flex justify-content-between">
                                      <p style={{ color: "green" }}>
                                        Total: ${" "}
                                        {formatNumber(valueStockRecaudado)}
                                      </p>
                                      {inputIndexEdit == index ? (
                                        <div>
                                          <Tooltip
                                            title="Cerrar"
                                            className=""
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                setInputIndexEdit(null);
                                                setNuevoValorStockFinal(0);
                                                setNuevoValorStockInicial(0);
                                                setNuevoValorUnidad(null);
                                                setNuevoValorRecaudadoInput(
                                                  null
                                                );
                                              }}
                                            >
                                              <CloseIcon
                                                style={{ color: "#fc1406" }}
                                              />
                                            </IconButton>
                                          </Tooltip>

                                          <Tooltip
                                            title="Guardar y Enviar"
                                            className=""
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                guardarNuevoValores(
                                                  item,
                                                  index,
                                                  item?.unidadProducto ||
                                                    item?.unidad,
                                                  item?.nombre ||
                                                    item?.producto?.nombre
                                                );
                                              }}
                                            >
                                              <DifferenceIcon
                                                style={{ color: "#78ae62" }}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        </div>
                                      ) : (
                                        <div>
                                          <Tooltip
                                            title="Editar Producto"
                                            className=""
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                modificarValores(
                                                  item,
                                                  index,
                                                  item?.nombre ||
                                                    item?.producto?.nombre
                                                );
                                              }}
                                            >
                                              <EditIcon
                                                style={{ color: "#fea50e" }}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="card p-3">
                                    <div className="d-flex flex-row mb-3">
                                      <img
                                        src={item?.producto?.img}
                                        className="ImgPortadaProducto"
                                      />
                                      <div className="d-flex flex-column ml-2">
                                        <span>{item?.producto?.nombre}</span>
                                        <span
                                          className="text-black-50"
                                          style={{ color: "green" }}
                                        >
                                          Precio:{" "}
                                          <strong>
                                            $
                                            {formatNumber(item?.precioProducto)}
                                          </strong>
                                        </span>
                                        <span className="ratings ">
                                          Unidad:{" "}
                                          {inputIndexEdit == index ? (
                                            <select
                                              className="unidadProductoInput"
                                              value={nuevoValorUnidad}
                                              defaultValue={nuevoValorUnidad}
                                              onChange={(e) => {
                                                setNuevoValorUnidad(
                                                  e.target.value
                                                );
                                              }}
                                            >
                                              <option
                                                disabled
                                                selected
                                                value=""
                                              >
                                                Seleccionar
                                              </option>
                                              <option value="Bolsitas">
                                                Bolsitas
                                              </option>
                                              <option value="Paquetes">
                                                Paquetes
                                              </option>
                                              <option value="Cajas">
                                                Cajas
                                              </option>
                                              <option value="KG">KG</option>
                                              <option value="UN">UN</option>
                                              <option value="Litros">
                                                Litros
                                              </option>
                                              <option value="Otros">
                                                Otro
                                              </option>
                                            </select>
                                          ) : (
                                            valueUnidad
                                          )}
                                          {/* */}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="formularioStockProducto">
                                      <form
                                        id="formAuthentication"
                                        className="form-group"
                                      >
                                        <hr />
                                        <div className="form-row">
                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Inicial
                                            </p>
                                            {inputIndexEdit == index ? (
                                              <input
                                                type="number"
                                                name="stockInicial"
                                                placeholder={
                                                  nuevoValorStockInicial
                                                }
                                                defaultValue={
                                                  nuevoValorStockInicial
                                                }
                                                onChange={(e) => {
                                                  setNuevoValorStockInicial(
                                                    e.target.value
                                                  );
                                                }}
                                              />
                                            ) : (
                                              <h6>{valueStockInicial}</h6>
                                            )}
                                          </div>
                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Final
                                            </p>
                                            {inputIndexEdit == index ? (
                                              <input
                                                type="number"
                                                name="stockFinal"
                                                placeholder={
                                                  nuevoValorStockFinal
                                                }
                                                defaultValue={
                                                  nuevoValorStockFinal
                                                }
                                                onChange={(e) => {
                                                  setNuevoValorStockFinal(
                                                    e.target.value
                                                  );
                                                }}
                                              />
                                            ) : (
                                              <h6>{valueStockFinal}</h6>
                                            )}
                                          </div>
                                        </div>
                                      </form>
                                    </div>

                                    <div className="d-flex justify-content-between">
                                      <p style={{ color: "green" }}>
                                        Total: ${" "}
                                        {formatNumber(valueStockRecaudado)}
                                      </p>
                                      {inputIndexEdit == index ? (
                                        <div>
                                          <Tooltip
                                            title="Cerrar"
                                            className=""
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                setInputIndexEdit(null);
                                                setNuevoValorStockFinal(0);
                                                setNuevoValorStockInicial(0);
                                                setNuevoValorUnidad(null);
                                              }}
                                            >
                                              <CloseIcon
                                                style={{ color: "#fc1406" }}
                                              />
                                            </IconButton>
                                          </Tooltip>

                                          <Tooltip
                                            title="Guardar y Enviar"
                                            className=""
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                guardarNuevoValores(
                                                  item,
                                                  index,
                                                  item?.unidadProducto ||
                                                    item?.unidad,
                                                  item?.nombre ||
                                                    item?.producto?.nombre
                                                );
                                              }}
                                            >
                                              <DifferenceIcon
                                                style={{ color: "#78ae62" }}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        </div>
                                      ) : (
                                        <div>
                                          <Tooltip
                                            title="Editar Producto"
                                            className=""
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                modificarValores(
                                                  item,
                                                  index,
                                                  item?.nombre ||
                                                    item?.producto?.nombre
                                                );
                                              }}
                                            >
                                              <EditIcon
                                                style={{ color: "#fea50e" }}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          }
                        })}
                      </div>
                    ) : (
                      null
                    )}

                    {stockList?.length > 0 ? (
                      <div align="center" className="my-5">
                        <button
                          className="btn btn-success"
                          onClick={() => {
                            actualizarDistribuidor();
                          }}
                        >
                          Actualizar Distribuidor
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
                }
                

                {/* Productos De Distribuidores No Registrados */}
                <div className="container mt-5">
                  <div>
                    {nuevoStockProductos?.length > 0 ? (
                      <div className="row">
                        {nuevoStockProductos?.map((item, index) => {
                          let valorRacaudadoTotal = "0.00";
                          let existeProducto = false

                          for (
                            var i = 0;
                            i < listaNuevosProductos?.length;
                            i++
                          ) {
                            if (
                              listaNuevosProductos[i]?.producto == item?.uid
                            ) {
                              valorRacaudadoTotal =
                                listaNuevosProductos[i]?.totalRecaudado;

                                existeProducto = true
                            }
                          }

                          console.log(existeProducto)

                          if (item?.listaInventario == true) {
                            return (
                              <div className="tarjetaProductoDistribuidor col-md-4">
                                {item?.totalEdit == true ? (
                                  <div className="card p-3">
                                    <div className="d-flex flex-row mb-3">
                                      <img
                                        src={item?.img}
                                        className="ImgPortadaProducto"
                                      />
                                      <div className="d-flex flex-column ml-2">
                                        <span>{item?.nombre}</span>
                                        <span
                                          className="text-black-50"
                                          style={{ color: "green" }}
                                        >
                                          Precio:{" "}
                                          <strong>
                                            ${formatNumber(item?.precio)}
                                          </strong>
                                        </span>
                                        <span className="ratings ">
                                          Unidad:{" "}
                                          <select
                                            disabled = {existeProducto}
                                            className="unidadProductoInput"
                                            onChange={(e) => {
                                              setNuevoValorUnidad(
                                                e.target.value
                                              );
                                            }}
                                          >
                                            <option disabled value="" selected>
                                              Seleccionar
                                            </option>
                                            <option value="Bolsitas">
                                              Bolsitas
                                            </option>
                                            <option value="Paquetes">
                                              Paquetes
                                            </option>
                                            <option value="Cajas">Cajas</option>
                                            <option value="KG">KG</option>
                                            <option value="UN">UN</option>
                                            <option value="Litros">
                                              Litros
                                            </option>
                                            <option value="Docena">
                                              Docena
                                            </option>
                                            <option value="Litros">Otro</option>
                                          </select>
                                        </span>
                                      </div>
                                    </div>
                                    <div className="formularioStockProducto">
                                      <form
                                        id="formAuthentication"
                                        className="form-group"
                                      >
                                        <hr />
                                        <div className="form-row">
                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Inicial
                                            </p>
                                            <input
                                              type="number"
                                              name="stockInicial"
                                              disabled = {existeProducto}
                                              onChange={(e) => {
                                                setNuevoValorStockInicial(
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </div>

                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Final
                                            </p>
                                            <input
                                              name="stockFinal"
                                              type="number"
                                              disabled = {existeProducto}
                                              onChange={(e) => {
                                                setNuevoValorStockFinal(
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </div>

                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              $ Recaudado
                                            </p>
                                            <input
                                              name="stockTotalRecaudado"
                                              type="number"
                                              disabled = {existeProducto}
                                              onChange={(e) => {
                                                setNuevoValorRecaudadoInput(
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </div>
                                        </div>
                                      </form>
                                    </div>

                                    <div className="d-flex justify-content-between">
                                      <p style={{ color: "green" }}>
                                        Total: $ {valorRacaudadoTotal}
                                        {/*  {formatNumber(valueStockRecaudado)} */}
                                      </p>
                                      {
                                        existeProducto == true ? <i style={{fontWeight:"bold"}}>Guardado</i> :
                                        <Tooltip
                                        title="Guardar Nuevo Producto"
                                        className=""
                                        arrow
                                      >
                                        <IconButton
                                          onClick={() => {
                                            registrarNuevoProducto(item);
                                          }}
                                        >
                                          <DifferenceIcon
                                            style={{ color: "#78ae62" }}
                                          />
                                        </IconButton>
                                      </Tooltip>

                                      }
                                      
                                    </div>
                                  </div>
                                ) : (
                                  <div className="card p-3">
                                    <div className="d-flex flex-row mb-3">
                                      <img
                                        src={item?.img}
                                        className="ImgPortadaProducto"
                                      />
                                      <div className="d-flex flex-column ml-2">
                                        <span>{item?.nombre}</span>
                                        <span
                                          className="text-black-50"
                                          style={{ color: "green" }}
                                        >
                                          Precio:{" "}
                                          <strong>
                                            ${formatNumber(item?.precio)}
                                          </strong>
                                        </span>
                                        <span className="ratings ">
                                          Unidad:{" "}
                                          <select
                                           disabled = {existeProducto}
                                            className="unidadProductoInput"
                                            onChange={(e) => {
                                              setNuevoValorUnidad(
                                                e.target.value
                                              );
                                            }}
                                          >
                                            <option disabled selected value="">
                                              Seleccionar
                                            </option>
                                            <option value="Bolsitas">
                                              Bolsitas
                                            </option>
                                            <option value="Paquetes">
                                              Paquetes
                                            </option>
                                            <option value="Cajas">Cajas</option>
                                            <option value="KG">KG</option>
                                            <option value="UN">UN</option>
                                            <option value="Litros">
                                              Litros
                                            </option>
                                            <option value="Otros">Otro</option>
                                          </select>
                                          {/* */}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="formularioStockProducto">
                                      <form
                                        id="formAuthentication"
                                        className="form-group"
                                      >
                                        <hr />
                                        <div className="form-row">
                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Inicial
                                            </p>
                                            <input
                                              disabled = {existeProducto}
                                              type="number"
                                              name="stockInicial"
                                              onChange={(e) => {
                                                setNuevoValorStockInicial(
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </div>
                                          <div className="col-4">
                                            <p className="dis fw-bold mb-2">
                                              Stock Final
                                            </p>
                                            <input
                                              disabled = {existeProducto}
                                              type="number"
                                              name="stockFinal"
                                              onChange={(e) => {
                                                setNuevoValorStockFinal(
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </div>
                                        </div>
                                      </form>
                                    </div>

                                    <div className="d-flex justify-content-between">
                                      <p style={{ color: "green" }}>
                                        Total: $ {valorRacaudadoTotal}
                                        {/*  {formatNumber(valueStockRecaudado)} */}
                                      </p>
                                      {
                                        existeProducto == true ? <i style={{fontWeight:"bold"}}>Guardado</i> :
                                        <Tooltip
                                        title="Guardar Nuevo Producto"
                                        className=""
                                        arrow
                                      >
                                        <IconButton
                                          onClick={() => {
                                            registrarNuevoProducto(item);
                                          }}
                                        >
                                          <DifferenceIcon
                                            style={{ color: "#78ae62" }}
                                          />
                                        </IconButton>
                                      </Tooltip>

                                      }
                                      
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          }
                        })}
                      </div>
                    ) : (
                      null
                    )}
                  </div>
                  <div align="center" className="my-5">
                    {listaNuevosProductos.length > 0 && cantidad_productos_distribuidores ==  listaNuevosProductos.length? (
                      <button
                        className="btn btn-success"
                        onClick={() => {
                          registrarNuevoDistribuidor();
                        }}
                      >
                        Guardar Distribuidor
                      </button>
                    ) : null}
                  </div>
                </div>

                <hr className="hrNoticias" />

                <div className="container" align="center">
                  <Tooltip title="Cancelar y Volver Atrás" arrow>
                    <button className="btn btn-danger mx-2">Cancelar</button>
                  </Tooltip>
                  <Tooltip title="Resumen Y Enviar Parte" arrow>
                    <button
                      className="btn btn-info mx-2"
                      type="button"
                      onClick={(e) => {
                        almacenarParte(e);
                      }}
                    >
                      Resumen
                    </button>
                  </Tooltip>
                </div>
              </div>
            </div>
          </div>
          <ConfirmarParteEdit item={nuevoParte} />
        </div>
        <Footer />
      </div>
    </Container>
  );
};

EditarParteDelDia.propTypes = {
  getDistribuidores: PropTypes.func.isRequired,
  getProductosDistribuidores: PropTypes.func.isRequired,
};

const mapStateToProps = (state) => ({
  distribuidor: state.distribuidoresReducer,
  parte: state.parteDelDiaReducer,
});

export default connect(mapStateToProps, {
  getDistribuidores,
  getProductosDistribuidores,
})(EditarParteDelDia);
