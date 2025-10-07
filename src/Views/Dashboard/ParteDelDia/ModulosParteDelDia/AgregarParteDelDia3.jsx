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
import AddCircleIcon from "@mui/icons-material/AddCircle";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Tooltip from "@mui/material/Tooltip";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import ModalAgregarNota from "./ModalAgregarNota";
import { Link } from "react-router-dom";
import ConfirmarParte from "./ConfirmarParte";
import imgCaja from "../../../../Components/Assets/Images/Icons/CajaVacia.png";
import imgDistribuidor from "../../../../Components/Assets/Images/Icons/distribuidores.png";
import ModalCambioInicial from "./ModalCambioInicial";
import ModalTotalCaja from "./ModalTotalCaja";
import { convertirPesoAKilos } from "../../../../Components/Helpers/formatoKilos";

const AgregarParteDelDia3 = ({
  getDistribuidores,
  getProductosDistribuidores,
  distribuidor: {
    distribuidores,
    productos_distribuidores,
    cantidad_productos_distribuidores,
  },
  match,
}) => {
  const inputRefStockInicial = useRef();
  const inputRefStockFinal = useRef();

  const [recaudacionRetirada, setRecaudacionRetirada] = useState(false)

  const [isLoaderProducto, setIsLoaderProducto] = useState(false);
  const [distribuidorSeleccionado, setDistribuidorSeleccionado] = useState();

  const [recaudadoEdit, setRecaudadoEdit] = useState(null);
  const [inputStockInical, setInputStockInicial] = useState(0);
  const [inputStockFinal, setInputStockFinal] = useState(0);
  const [inputUnidadMedidaProducto, setInputUnidadMedidaProducto] =
    useState(null);
  const [inputNota, setInputNota] = useState("No hay nota");
  const [inputCambioInicial, setInputCambioInicial] = useState(
    "No hay Cambio Inicial"
  );
  const [inputTotalCaja, setInputTotalCaja] = useState(0);

  const [ocultarBotonGeneral, setOcultarBotonGeneral] = useState(false);

  //Estado para guardar todos los productos
  const [productosList, setProductosList] = useState([]);
  const [listaCreada, setListaCreada] = useState(false);

  const [optSmModalNota, setOptSmModalNota] = useState(false);

  const toggleShowNotas = (item) => {
    if (item) {
      setInputNota(item);
      /* console.log(item); */
    } else {
      setInputNota("No hay nota");
    }
    setOptSmModalNota(!optSmModalNota);
  };

  const [optSmModalCambioIncial, setOptSmModalCambioIncial] = useState(false);
  const toggleShowCambioInicial = (data) => {
    if (data) {
      setInputCambioInicial(data);
    }
    setOptSmModalCambioIncial(!optSmModalCambioIncial);
  };

  const [optSmModalTotalCaja, setOptSmModalTotalCaja] = useState(false);
  const toggleShowTotalCaja = (data) => {
    if (data) {
      setInputTotalCaja(data);
    }
    setOptSmModalTotalCaja(!optSmModalTotalCaja);
  };

  useEffect(() => {
    getDistribuidores();
    getProductosDistribuidores();
  }, []);

  //Funcion para mostrar los productos de un distribuidor en especifico.
  const consultarProductos = async (id) => {
    setInputStockInicial(0);
    setInputStockFinal(0);
    setOcultarBotonGeneral(false);
    setDistribuidorSeleccionado(id);
    setIsLoaderProducto(true);
    setInputNota("No hay nota")
    /* console.log(id) */
    if (id) {
      await getProductosDistribuidores(id);
      /* setDataProductos(res.data) */
      setIsLoaderProducto(false);
    }
  };

  const [nroProductosRegistrados, setNroProductosRegistrados] = useState(0);

  const guardarValorInputs = async (itemID, precio, nombre, unidadM, pesoProducto) => {
    const precioProducto = parseInt(precio);
    const stockTotal = parseInt(inputStockInical - inputStockFinal);
    let recaudado = 0;
    /* console.log(recaudadoEdit) */
    if (recaudadoEdit > 0) {
      recaudado = parseInt(recaudadoEdit);
    } else {
      recaudado = precioProducto * stockTotal;
    }
    //console.log(precioProducto * stockTotal)

    /* console.log(pesoProducto) */
    let pesoEnKilos = convertirPesoAKilos(pesoProducto)
    /* console.log(pesoEnKilos) */

    let kilosVendidos
    if(pesoProducto == 0){
      kilosVendidos = (inputStockInical - inputStockFinal);
    }else {
      kilosVendidos = (inputStockInical - inputStockFinal) * pesoEnKilos;
    }

    /*console.log("Se vendieron " + kilosVendidos + " kilos del producto.");*/

    await setProductosList([
      ...productosList,
      {
        producto: itemID,
        productoNombre: nombre,
        stockInicial: parseInt(inputStockInical),
        stockFinal: parseInt(inputStockFinal),
        precioProducto: precioProducto,
        totalvendido: stockTotal,
        totalRecaudado: recaudado,
        unidadProducto: inputUnidadMedidaProducto == null ? unidadM : inputUnidadMedidaProducto,
        kilosVendidos: kilosVendidos
      },
    ]);
    setListaCreada(true);
    setNroProductosRegistrados(nroProductosRegistrados + 1);
    setInputStockInicial(0);
    setInputStockFinal(0);
    setInputUnidadMedidaProducto(null);
    setRecaudadoEdit(null);

    /* console.log(productosList) */
  };

  /* useEffect(() => {
    console.log(productosList);
  }, [productosList]); */

  //Funcion Para Guardar Todos los productos en el distribuidor Correspondiente
  const [listDistribuidores, setListDistribuidores] = useState([]);

  const guardarDistribuidor = () => {
    /*  window.scrollTo({
       top: document.body.scrollHeight,
       behavior: 'smooth',
     }) */

    setOcultarBotonGeneral(true);
    var productoMasVendido = -1;
    var nombreProducto = "";

    for (var i = 0; i < productosList.length; i++) {
      //console.log("nro: ", i)
      if (productosList[i].totalvendido > productoMasVendido) {
        productoMasVendido = productosList[i].totalvendido;
        nombreProducto = productosList[i].producto;
      }
    }

    //console.log(nombreProducto)
    let sumTotal = 0;
    for (var x = 0; x < productosList.length; x++) {
      /* console.log(productosList[x]) */
      sumTotal = sumTotal + productosList[x].totalRecaudado;
    }

    /* console.log(sumTotal) */
    setListDistribuidores([
      ...listDistribuidores,
      {
        nombre: distribuidorSeleccionado,
        nota: inputNota,
        /* familiasParticipantes: inputNroFamilias, */
        stock: productosList,
        prodmasvendido: nombreProducto,
        totalVendidoStock: sumTotal,
        recaudacionRetirada: recaudacionRetirada
      },
    ]);
    setProductosList([]);
    setListaCreada(false);
    setNroProductosRegistrados(0);
    setDistribuidorCompletado(true);
    setRecaudacionRetirada(false)
  };

  const eliminarProductoList = async (itemID) => {
    /*    console.log(itemID)
    console.log(productosList) */
    /* inputRefStockInicial.current.value = ''
    inputRefStockFinal.current.value = '' */

    /* console.log(inputRefStockInicial) */

    const remove = await removeIndex(productosList, itemID);

    setNroProductosRegistrados(nroProductosRegistrados - 1);
    // console.log(remove)
    const list = productosList;
    list.splice(remove, 1);
    setProductosList([...list]);

    if (list.length == 0) {
      setListaCreada(false);
    }

    /*     console.log(arrayInventarioList); */
  };

  const eliminarDistribuidorList = async (itemID) => {
    const remove = await removeIndexDistribuidor(listDistribuidores, itemID);

    const list = listDistribuidores;
    list.splice(remove, 1);
    setListDistribuidores([...list]);
    setDistribuidorCompletado(false);
    /* if (list.length == 0) {
      setListaCreada(false);
    } */

    /*     console.log(arrayInventarioList); */
    setOcultarBotonGeneral(false);
  };

  const removeIndex = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      //console.log(list)
      if (list[i].producto === value) {
        /* console.log(list) */
        return i;
      }
    }
  };

  const removeIndexDistribuidor = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      //console.log(list)
      if (list[i].nombre === value) {
        /* console.log(list[i]) */
        return i;
      }
    }
  };

  //Funcion para guardar Todo los distribuidores dentro de otro array
  const [stockList, setStockList] = useState();
  const fechaActual = new Date();

  const almacenarParte = () => {
    let recFinal = 0;
    
    for (let i = 0; i < listDistribuidores.length; i++) {
      /* console.log(listDistribuidores[i]) */
      let listaS = listDistribuidores[i].stock;
      
      if(listDistribuidores[i].recaudacionRetirada == false){
        for (let x = 0; x < listaS.length; x++) {
          /* console.log(listaS[x].totalRecaudado); */
          recFinal = recFinal + listaS[x].totalRecaudado;
        }
      }
    }

    setStockList({
      fecha: fechaActual,
      nroSemana: match.params.nroSemana,
      cambioInicial: inputCambioInicial,
      totalEnCaja: inputTotalCaja,
      distribuidor: listDistribuidores,
      recaudacionTotal: recFinal,
      ubicacion: match.params.idPunto,
      ubicacionText: match.params.nombrePunto,
    });
  };

  const [distribuidorCompletado, setDistribuidorCompletado] = useState(false);
  /* const [nombreDistribuidorCompleto, setNombreDistribuidorCompletado] = useState(null) */

  useEffect(() => {
    const obj = listDistribuidores.filter(
      (item) => item.nombre === distribuidorSeleccionado
    );
     /* console.log(obj) */
    if (obj.length > 0) {
      setDistribuidorCompletado(true);
    } else {
      setDistribuidorCompletado(false);
      
    }
  }, [distribuidorSeleccionado]);

  /* console.log(stockList) */
  /* console.log(ocultarBotonGeneral) */
  const [nombreDistribuidorSeleccionado, setNombreDistribuidorSeleccionado] = useState(null)

  /* console.info("nuevo")
  console.info(distribuidores[10]) */

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                  <div className="float-right">
                    {listDistribuidores?.length > 0 ? (
                      <button
                        type="button"
                        class="btn btn-outline-danger btn-icon-text"
                        onClick={() => {
                          almacenarParte();
                        }}
                      >
                        <i class="ti-upload btn-icon-prepend"></i>
                        Ver Parte Del Dia
                      </button>
                    ) : null}
                  </div>

                  <Link to="/seleccionar-punto">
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
                    <h5>
                      Parte Del Dia Del Punto :{" "}
                      <b className="nombrePunto">{match.params.nombrePunto}</b>
                    </h5>
                    <h6 style={{color:"green"}}><strong>SEMANA {match.params.nroSemana}</strong></h6>
                    {/* setInputTotalCaja */}
                    <button
                      className="btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      onClick={() => {
                        toggleShowCambioInicial();
                      }}
                    >
                      Cambio Inicial{" "}
                    </button>
                    <button
                      className="btn btn-dark btn-icon-text text-white btn-sm cambioInicial mx-1"
                      onClick={() => {
                        toggleShowTotalCaja();
                      }}
                    >
                      Total En Caja
                    </button>
                    <hr />
                  </div>
                  {distribuidores?.length > 0 ? (
                    <div className="row py-2" key={distribuidores?.uid}>
                      {distribuidores?.map((distribuidor) => {
                        let disSeleccionado;
                        let disGuardado;

                        for (var i = 0; i < distribuidores?.length; i++) {
                          if (
                            distribuidores[i]?.uid == distribuidorSeleccionado
                          ) {
                            disSeleccionado = distribuidores[i]?.uid;
                          }
                        }

                        for (var i = 0; i < listDistribuidores?.length; i++) {
                          if (
                            listDistribuidores[i]?.nombre == distribuidor?.uid
                          ) {
                            disGuardado = listDistribuidores[i]?.nombre;
                          }
                        }

                        /*  console.info(disGuardado); */
                        return (
                          <div className="col-md-3 mb-3">
                            {disGuardado == distribuidor?.uid ? (
                              <button
                                disabled={listaCreada}
                                type="button"
                                
                                className={
                                  disSeleccionado == distribuidor?.uid
                                    ? "btn btn-info btn-icon-text"
                                    : "btn btn-outline-info btn-icon-text"
                                }
                                onClick={(e) => {
                                  consultarProductos(distribuidor?.uid)
                                  setNombreDistribuidorSeleccionado(e.target.innerText)
                                }}
                              >
                                <i className="ti-check"> </i>
                                {distribuidor?.nombre}
                              </button>
                            ) : (
                              <button
                                disabled={listaCreada}
                                type="button"
                                className={
                                  disSeleccionado == distribuidor?.uid
                                    ? "btn btn-success btn-icon-text"
                                    : "btn btn-outline-success btn-icon-text"
                                }
                                onClick={(e) => {
                                  consultarProductos(distribuidor?.uid);
                                  setNombreDistribuidorSeleccionado(e.target.innerText)
                                }}
                              >
                                <i className="ti-user"> </i>
                                {distribuidor?.nombre}
                              </button>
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
                {distribuidorCompletado ? (
                  <div align="center">
                    <hr />
                    <div align="center">
                    <h4>{nombreDistribuidorSeleccionado ? nombreDistribuidorSeleccionado : null}</h4>
                    </div>
                    <img src={imgDistribuidor} alt="IMAGEN" width="100px" />
                    <p>Distribuidor Completado</p>
                    <button
                      className="btn btn-warning"
                      onClick={() => {
                        eliminarDistribuidorList(distribuidorSeleccionado);
                      }}
                    >
                      ELIMINAR
                    </button>
                    <hr />
                  </div>
                ) : (
                  <div>
                    <hr />
                    <div align="center">
                    <h4>{nombreDistribuidorSeleccionado ? nombreDistribuidorSeleccionado : null}</h4>
                    </div>
                    <div align="center" className="my-2">
                    {productosList?.length > 0 ? (
                        <div>
                          <Tooltip title={
                            recaudacionRetirada == true ? "[Activado] Si desactivas la opción la recaudación se volverá a sumar al total.." : "[Desactivado] Si activas la opción la recaudación no se sumará al total."
                          } arrow  placement="right">
                          <button
                          className={recaudacionRetirada == true ? "btn btn-success btn-icon-text text-white btn-sm textoNota" : "btn btn-dark btn-icon-text text-white btn-sm textoNota"}
                          onClick={()=>{setRecaudacionRetirada(!recaudacionRetirada)}}
                        >
                          <i className="ti-email"> </i>Recaudacion Retirada
                        </button>
                          </Tooltip>
                          
                        </div>
                      ) : null}
                    </div>
                    <div align="center">
                      {productosList?.length > 0 ? (
                        <div>
                          <button
                          className="btn btn-dark btn-icon-text text-white btn-sm textoNota"
                          onClick={() => {
                            toggleShowNotas();
                          }}
                        >
                          <i className="ti-clipboard"> </i>Agregar Nota
                        </button>
                        </div>
                      ) : null}
                    </div>
                    {distribuidorSeleccionado ? (
                      <>
                        <div className="container mt-5">
                          {isLoaderProducto ? (
                            <div align="center">
                              <Spinner />
                            </div>
                          ) : (
                            <>
                              {productos_distribuidores?.length > 0 ? (
                                <div className="row">
                                  {productos_distribuidores?.map((item) => {
                                    let listaGuardada = false;
                                    let checked;
                                    let recuadadoTotal = 0;
                                    let cantVendido = 0;

                                    /* console.log() */

                                    let valorStockIncial;
                                    let valorStockFinal;
                                    let valorStockRecaudadoEdit;

                                    for (
                                      var i = 0;
                                      i < productosList?.length;
                                      i++
                                    ) {
                                      if (
                                        productosList[i]?.producto == item?.uid
                                      ) {
                                        checked = productosList[i]?.producto;
                                        recuadadoTotal =
                                          productosList[i]?.totalRecaudado;
                                        cantVendido =
                                          productosList[i]?.totalvendido;

                                        valorStockIncial =
                                          productosList[i]?.stockInicial;
                                        valorStockFinal =
                                          productosList[i]?.stockFinal;
                                      }
                                    }

                                    for (
                                      var i = 0;
                                      i < listDistribuidores?.length;
                                      i++
                                    ) {
                                      if (
                                        listDistribuidores[i]?.nombre ==
                                        distribuidorSeleccionado
                                      ) {
                                        listaGuardada = true;
                                      }
                                    }
                                    /* console.log(productosList); */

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
                                                      $
                                                      {formatNumber(
                                                        item?.precio
                                                      )}
                                                    </strong>
                                                  </span>
                                                  <span
                                                    className="text-black-50"
                                                    style={{ color: "green" }}
                                                  >
                                                    Peso:{" "}
                                                    <strong>
                                                      
                                                      {formatNumber(
                                                        item?.peso
                                                      )} {" "} Kilo/s
                                                    </strong>
                                                  </span>
                                                  <span className="ratings">
                                                    Unidad:{" "}
                                                    <select
                                                      className="unidadProductoInput"
                                                      disabled={
                                                        checked == item?.uid
                                                          ? true
                                                          : false
                                                      }
                                                      /* value={inputUnidadMedidaProducto} */
                                                      onChange={(e) => {
                                                        setInputUnidadMedidaProducto(
                                                          e.target.value
                                                        );
                                                      }}
                                                    >
                                                      <option disabled value="">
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
                                                      <option
                                                        value="KG"
                                                        selected
                                                      >
                                                        KG
                                                      </option>
                                                      <option value="UN">
                                                        UN
                                                      </option>
                                                      <option value="Litros">
                                                        Litros
                                                      </option>
                                                      <option value="Docena">
                                                        Docena
                                                      </option>
                                                      <option value="Litros">
                                                        Otro
                                                      </option>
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
                                                        /*  value={inputStockInical} */
                                                        ref={
                                                          inputRefStockInicial
                                                        }
                                                        disabled={
                                                          checked == item?.uid
                                                            ? true
                                                            : false
                                                        }
                                                        className="form-control"
                                                        onChange={(e) => {
                                                          setInputStockInicial(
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
                                                        ref={inputRefStockFinal}
                                                        disabled={
                                                          checked == item?.uid
                                                            ? true
                                                            : false
                                                        }
                                                        type="number"
                                                        className="form-control"
                                                        onChange={(e) => {
                                                          setInputStockFinal(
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
                                                        /* value={inputStockFinal} */
                                                        disabled={
                                                          checked == item?.uid
                                                            ? true
                                                            : false
                                                        }
                                                        type="number"
                                                        className="form-control"
                                                        onChange={(e) => {
                                                          setRecaudadoEdit(
                                                            e.target.value
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </form>
                                              </div>
                                              {listaGuardada ? null : (
                                                <div className="d-flex justify-content-between">
                                                  <p style={{ color: "green" }}>
                                                    Cant Vendida: {cantVendido}{" "}
                                                    KG
                                                  </p>
                                                  {checked == item?.uid ? (
                                                    <button
                                                      className="btn btn-danger text-white"
                                                      onClick={() => {
                                                        eliminarProductoList(
                                                          item?.uid
                                                        );
                                                      }}
                                                    >
                                                      Modificar
                                                    </button>
                                                  ) : (
                                                    <button
                                                      className="btn btn-success"
                                                      onClick={() => {
                                                        guardarValorInputs(
                                                          item?.uid,
                                                          item?.precio,
                                                          item?.nombre,
                                                          item?.unidad,
                                                          item?.peso
                                                        );
                                                      }}
                                                    >
                                                      Guardar
                                                    </button>
                                                  )}
                                                </div>
                                              )}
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
                                                      $
                                                      {formatNumber(
                                                        item?.precio
                                                      )}
                                                    </strong>
                                                  </span>
                                                  <span
                                                    className="text-black-50"
                                                    style={{ color: "green" }}
                                                  >
                                                    Peso:{" "}
                                                    <strong>
                                                      {formatNumber(
                                                        item?.peso
                                                      )}
                                                      {" "}Kilo/s
                                                    </strong>
                                                  </span>
                                                  <span className="ratings ">
                                                    Unidad:{" "}
                                                    <select
                                                      className="unidadProductoInput"
                                                      disabled={
                                                        checked == item?.uid
                                                          ? true
                                                          : false
                                                      }
                                                      /* value={inputUnidadMedidaProducto} */
                                                      onChange={(e) => {
                                                        setInputUnidadMedidaProducto(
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
                                                      <option value="KG">
                                                        KG
                                                      </option>
                                                      <option value="UN">
                                                        UN
                                                      </option>
                                                      <option value="Litros">
                                                        Litros
                                                      </option>
                                                      <option value="Litros">
                                                        Otro
                                                      </option>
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
                                                        disabled={
                                                          checked == item?.uid
                                                            ? true
                                                            : false
                                                        }
                                                        className="form-control"
                                                        onChange={(e) => {
                                                          setInputStockInicial(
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
                                                        /* value={inputStockFinal} */
                                                        disabled={
                                                          checked == item?.uid
                                                            ? true
                                                            : false
                                                        }
                                                        type="number"
                                                        className="form-control"
                                                        onChange={(e) => {
                                                          setInputStockFinal(
                                                            e.target.value
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </form>
                                              </div>
                                              {listaGuardada ? null : (
                                                <div className="d-flex justify-content-between">
                                                  {recuadadoTotal == 0 ? (
                                                    <p
                                                      style={{ color: "green" }}
                                                    >
                                                      Recaudado: $ 0.00
                                                    </p>
                                                  ) : (
                                                    <p
                                                      style={{ color: "green" }}
                                                    >
                                                      Recaudado: ${" "}
                                                      {formatNumber(
                                                        recuadadoTotal
                                                      )}
                                                    </p>
                                                  )}
                                                  {checked == item?.uid ? (
                                                    <button
                                                      className="btn btn-danger text-white"
                                                      onClick={() => {
                                                        eliminarProductoList(
                                                          item?.uid
                                                        );
                                                      }}
                                                    >
                                                      Modificar
                                                    </button>
                                                  ) : (
                                                    <button
                                                      className="btn btn-success"
                                                      onClick={() => {
                                                        guardarValorInputs(
                                                          item?.uid,
                                                          item?.precio,
                                                          item?.nombre,
                                                          item?.unidad,
                                                          item?.peso
                                                        );
                                                      }}
                                                    >
                                                      Guardar
                                                    </button>
                                                  )}
                                                </div>
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      );
                                    }
                                  })}
                                </div>
                              ) : (
                                <div align="center">
                                  <img
                                    src={imgCaja}
                                    alt="IMAGEN"
                                    width="100px"
                                  />
                                  <h3 style={{ color: "red" }}>
                                    No Hay Productos Cargados...
                                  </h3>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </>
                    ) : (
                      <div align="center">
                        {distribuidores?.length > 0 ? (
                          <h3 style={{ color: "green" }}>
                            <i className="ti-hand-point-up"> </i>Necesita
                            Seleccionar Un Distribuidor
                          </h3>
                        ) : null}
                      </div>
                    )}
                    {cantidad_productos_distribuidores == 0 ? null : (
                      <div>
                        <hr />
                        <div
                          align="center"
                          hidden={
                            cantidad_productos_distribuidores ==
                            nroProductosRegistrados
                              ? false
                              : true
                          }
                        >
                          <button
                            className="btn btn-info"
                            disabled={ocultarBotonGeneral ? true : false}
                            onClick={() => {
                              guardarDistribuidor();
                            }}
                          >
                            Guardar Todos Los Productos
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <ModalAgregarNota
            funcionGuardarNota={toggleShowNotas}
            optSmModalNota={optSmModalNota}
            setOptSmModalNota={setOptSmModalNota}
          />
          <ModalCambioInicial
            funcionGuardarCambioInicial={toggleShowCambioInicial}
            optSmModalCambioIncial={optSmModalCambioIncial}
            setOptSmModalCambioIncial={setOptSmModalCambioIncial}
          />
          <ModalTotalCaja
            funcionGuardarTotalCaja={toggleShowTotalCaja}
            optSmModalTotalCaja={optSmModalTotalCaja}
            setOptSmModalTotalCaja={setOptSmModalTotalCaja}
          />

          <ConfirmarParte item={stockList} />
        </div>
        <Footer />
      </div>
    </Container>
  );
};

AgregarParteDelDia3.propTypes = {
  getDistribuidores: PropTypes.func.isRequired,
  getProductosDistribuidores: PropTypes.func.isRequired,
};

const mapStateToProps = (state) => ({
  distribuidor: state.distribuidoresReducer,
});

export default connect(mapStateToProps, {
  getDistribuidores,
  getProductosDistribuidores,
})(AgregarParteDelDia3);
