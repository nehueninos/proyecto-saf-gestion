import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import "./StyleParte/VerParte.css";
import { Link } from "react-router-dom";
import { formatNumber } from "../../../../Components/Helpers/formatoNumero.js";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { mostrarParteDiaUnico } from "../../../../Redux/Actions/parteDelDia.action";
/* import VerParteGeneral from "./VerParteGeneral"; */
import { fechaTexto } from "../../../../Components/Helpers/formatoFecha";

const VerParte = ({ mostrarParteDiaUnico, auth: { user }, parteDia: { parte_dia,kilosVendidos, loading } }) => {

/* console.log(kilosVendidos) */
  const [datosPunto, setDatosPunto] = useState(null);
  const [panelVisible, setPanelVisible] = useState(false);
  const [dataTablaStock, setDataTablaStock] = useState(null);
  const [idDistribuidor, setIdDistribuidor] = useState(null);
  const [nombreDistribuidor, setNombreDistribuidor] = useState(null);
  const [stockTotal, setStockTotal] = useState("0.00");
  const [notaDistribuidor, setNotaDistribuidor] = useState("")

  const mostrarPanelDatos = (data) => {
    setDataTablaStock(null);
    setNombreDistribuidor(null);
    setIdDistribuidor(null);
    setStockTotal("0.00");
    setNotaDistribuidor("")

    if (data?.uid == datosPunto?.uid) {
      setDatosPunto(null);
      setPanelVisible(false);
    } else {
      setDatosPunto(data);
      setPanelVisible(true);
    }
  };

  const cargarTabla = (idItem, nombreDis, data, nota) => {
    /* console.log(data.length) */
    if (idItem == idDistribuidor) {
      setDataTablaStock(null);
      setNombreDistribuidor(null);
      setIdDistribuidor(null);
      setStockTotal("0.00");
      setNotaDistribuidor("")
    } else {
      let sumTotal = 0;
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });

      for (var i = 0; i < data.length; i++) {
        /* console.log(data[i].totalRecaudado) */
        sumTotal = sumTotal + data[i].totalRecaudado;
      }

      setDataTablaStock(data);
      setNombreDistribuidor(nombreDis);
      setIdDistribuidor(idItem);
      setStockTotal(sumTotal);
      setNotaDistribuidor(nota)
    }
  };

  const [valorTotalGeneral, setValorTotalGeneral] = useState(0)

  useEffect(()=>{
    let recFinal = 0;
   /*  console.log(datosPunto?.distribuidor) */
    
    for (let i = 0; i < datosPunto?.distribuidor.length; i++) {
      
      let listaS = datosPunto?.distribuidor[i].stock;
     
        for (let x = 0; x < listaS.length; x++) {
          
          recFinal = recFinal + listaS[x].totalRecaudado;
        }
      
    }

    /* console.log(recFinal) */
    setValorTotalGeneral(recFinal)
  },[datosPunto])

 /*  console.log(user?.uid)
  console.log(user?.rol?.rol)
  console.log(datosPunto?.usuario?._id) */

/* console.log(parte_dia) */

//Generar Datos De toda La semana
const [datosSemanales, setDatosSemanales] = useState({})

const recopiarDatosGenerales = () => {
  
  let datos = parte_dia
  /* console.log(datos)
  console.log("dDDDDDDDDDDDDDDDDDDD") */
  let nuevoArray = []

  for (var i = 0; i < datos?.length; i++) {
    let obj = datos[i]
    for (var x= 0; x < obj?.partes?.length; x++) {
      let objParte = obj?.partes[x]
      nuevoArray.push(objParte)
   }
 }

 let cambioInicialTotal = 0
 let distribuidoresTotal
 let mesParte = nuevoArray[0]?.mesSemana
 let semanaParte = nuevoArray[0]?.nroSemana
 let alerta = false
 let recaudacionGeneral = 0
 let totalEnCajaGeneral = 0



  for (var x= 0; x < nuevoArray?.length; x++) {
     let fecha = fechaTexto(nuevoArray[x]?.fecha)
      if(nuevoArray[i]?.nroSemana != semanaParte){
        alerta = true
          console.log("El Parte es de " + nuevoArray[i]?.mesSemana + " y de la semana " + nuevoArray[i]?.nroSemana)
      }
      if(nuevoArray[i]?.mesSemana != mesParte){
        alerta = true
        console.log("El Parte es de " + nuevoArray[i]?.mesSemana + " y de la semana " + nuevoArray[i]?.nroSemana)
      }

      recaudacionGeneral = recaudacionGeneral + nuevoArray[x]?.recaudacionTotal
      totalEnCajaGeneral = totalEnCajaGeneral + nuevoArray[x]?.totalEnCaja
      
    }
    
  let recFinal = 0;
    /*  console.log(datosPunto?.distribuidor) */
    for (let a = 0; a < nuevoArray.length; a++) {
           let listaArray = nuevoArray[a]?.distribuidor
      for (let i = 0; i < listaArray?.length; i++) {      
        let listaS = listaArray[i].stock;
     /*    console.log(nuevoArray) */    
          for (let x = 0; x < listaS.length; x++) {        
            recFinal = recFinal + listaS[x].totalRecaudado;
          }
   }
    }

    // Crear un nuevo array con la sumatoria de 'recaudacionTotal' por fecha
const nuevoArray2 = datos.map(item => {
  const recaudacionTotalSumatoria = item.partes.reduce((acumulador, parte) => acumulador + parte.recaudacionTotal, 0);
  return {
    fechaF: item.fechaF,
    partes: [
      {
        recaudacionTotal: recaudacionTotalSumatoria
      }
    ]
  };
});


let labelsGrafico = []
let dataGrafico = []
for (var x= 0; x < nuevoArray2?.length; x++) {
  /* console.log(nuevoArray2[x]?.partes[0]?.recaudacionTotal) */
  let fechaText = fechaTexto(nuevoArray2[x]?.fechaF)
  labelsGrafico.push(fechaText)

  dataGrafico.push(nuevoArray2[x]?.partes[0]?.recaudacionTotal)
 }
/* 
 console.log(dataGrafico) */
    
    const myData = [
        { 
          labels:labelsGrafico,
          data: dataGrafico,
        },
    ];


  


    //Grafico Productos

// Objeto para almacenar la cantidad vendida de cada producto por su ID
const cantidadVendidaPorId = {};

// Recorremos el array general
datos.forEach((item) => {
  item.partes.forEach((parte) => {
    parte.distribuidor.forEach((distribuidor) => {
      distribuidor.stock.forEach((stockItem) => {
        const productoId = stockItem.producto._id;
        const stockInicial = stockItem.stockInicial;
        const stockFinal = stockItem.stockFinal;
        const unidadProducto = stockItem.unidadProducto;
        const nombreProducto = stockItem.producto.nombre;
        // Excluir los productos con nombre "Total Verduras" o "Total De Carne"
        if (nombreProducto !== "Total Verduras" && nombreProducto !== "Total De Carnes" && nombreProducto !== "Total De Carne" && nombreProducto !== "Total Carnes") {

          // Calculamos la cantidad vendida restando el stock inicial al stock final
        const cantidadVendida = stockInicial - stockFinal;

        if (cantidadVendidaPorId[productoId]) {
          // Si el producto ya existe en el objeto, acumula la cantidad vendida
          cantidadVendidaPorId[productoId].cantidadVendida += cantidadVendida;
        } else {
          // Si el producto no existe en el objeto, lo crea
          cantidadVendidaPorId[productoId] = {
            nombreProducto,
            cantidadVendida,
            unidadProducto,
            productoId,
          };
        }
        }
        
      });
    });
  });
});

// Convertimos el objeto en un array
const cantidadVendidaPorProducto = Object.values(cantidadVendidaPorId);



// Ordenar el array cantidadVendidaPorProducto de mayor a menor cantidad vendida
cantidadVendidaPorProducto.sort((a, b) => b.cantidadVendida - a.cantidadVendida);

let labelsGraficoProductos = []
let dataGraficoProductos = []
for (var x= 0; x < 5; x++) {
  /* console.log(nuevoArray2[x]?.partes[0]?.recaudacionTotal) */
  let pruducto_nombre = cantidadVendidaPorProducto[x].unidadProducto  + " " + cantidadVendidaPorProducto[x].nombreProducto 
  labelsGraficoProductos.push(pruducto_nombre)

  dataGraficoProductos.push(cantidadVendidaPorProducto[x].cantidadVendida)
 }
/* 
 console.log(dataGrafico) */
    
    const myDataProductos = [
        { 
          labels:labelsGraficoProductos,
          data: dataGraficoProductos,
        },
    ];

/* console.log(cantidadVendidaPorProducto); */

   let objGeneral ={
    alertaSemana: alerta,
    mesSemana: mesParte,
    nroSemana: semanaParte,
    recaudacionTotal: recaudacionGeneral,
    totalEnCaja: totalEnCajaGeneral,
    recaudacionFinal: recFinal,
    dataGrafico : myData,
    dataGraficoProductos: myDataProductos,
    kilosVendidosSemana: kilosVendidos
   }

  /*  console.log(objGeneral) */
   setDatosSemanales(objGeneral)

}

useEffect(()=>{
  recopiarDatosGenerales()
},[])

/* console.log(parte_dia[0]?.partes[0]) */
const [menuUbis, setMenuUbis] = useState(true)

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="event-schedule-area-two bg-color pad100">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <Link to="/parte-del-dia">
                    <button
                      type="button"
                      className="btn btn-inverse-success btn-icon"
                    >
                      <i className="ti-arrow-left"></i>
                    </button>
                  </Link>
                  <div className="section-title text-center">
                    <div className="title-text">
                      <h2>PARTE DEL DIA</h2>
                    </div>
                    <p>
                      Todos los Partes Diarios de la Semana{" "}
                      {parte_dia[0]?.partes[0]?.nroSemana}{" "}
                      Del Mes{" "} 
                      {parte_dia[0]?.partes[0]?.mesSemana}
                    </p>
                  </div>
                </div>
              </div>

              
              <div className="container-xl px-4 mt-4">
                {parte_dia?.length > 0 ? (
                  <div>
                     {parte_dia?.map((pdPuntos) => {
                        /* console.log(pdPuntos) */
                     
                        return(
                          <div key={pdPuntos?.fechaF}>
                             <div align="center">
                             <hr className="hr-text-parte" data-content={fechaTexto(pdPuntos?.fechaF)}/>
                            <div className="row py-2">
                              {pdPuntos?.partes?.map((ubi)=>{
                               /*  console.log(ubi) */
                               /* console.log( ubi?.ubicacion?._id + ubi?.fecha)
                               console.log(datosPunto?.ubicacion?._id + datosPunto?.fecha)
                               console.log("=======") */
                                 return (
                                  <div className="col-md-3 mb-3" key={ubi?.uid}>
                                    {
                                      ubi?.ubicacion?._id + ubi?.fecha == datosPunto?.ubicacion?._id + datosPunto?.fecha ?
                                      <button
                                      /* disabled={listaCreada} */
                                      type="button"
                                      className="btn btn-info btn-icon-text"
                                      onClick={() => {
                                        mostrarPanelDatos(ubi);
                                      }}
                                    >
                                      <i className="ti-clipboard"> </i>
                                      {ubi?.ubicacion?.tipo == "PuntoBarrio" ||
                                      ubi?.ubicacion?.tipo == "PuntoVisitado" ||
                                      ubi?.ubicacion?.tipo == "PuntoInterior"
                                        ? ubi?.ubicacion?.barrio
                                        : ubi?.ubicacion?.nombre}
                                    </button>
                                      :
                                      <button
                                      /* disabled={listaCreada} */
                                      type="button"
                                      className="btn btn-success btn-icon-text"
                                      onClick={() => {
                                        mostrarPanelDatos(ubi);
                                      }}
                                    >
                                      <i className="ti-location-pin"> </i>
                                      {ubi?.ubicacion?.tipo == "PuntoBarrio" ||
                                      ubi?.ubicacion?.tipo == "PuntoVisitado" ||
                                      ubi?.ubicacion?.tipo == "PuntoInterior"
                                        ? ubi?.ubicacion?.barrio
                                        : ubi?.ubicacion?.nombre}
                                    </button>
        
                                    }
                                  
                                  </div>
                                );
                              })}
                            </div>
                             </div>
                          </div>
                        )
                       
                      })}
                    
                  </div>
                ) : (
                  <div align="center">
                    <Spinner />
                  </div>
                )}

                <hr />

                {panelVisible ? (
                  <>
                    {datosPunto ? (
                      <div>
                        <div align="center" className="my-2">
                          <h5>
                          {datosPunto?.ubicacion?.tipo == "PuntoBarrio" ||
                              datosPunto?.ubicacion?.tipo == "PuntoVisitado" ||
                              datosPunto?.ubicacion?.tipo == "PuntoInterior"
                                ? datosPunto?.ubicacion?.barrio
                                : datosPunto?.ubicacion?.nombre}
                          </h5>
                          <h6>Semana {datosPunto?.nroSemana}</h6>
                          {/* {datosPunto?.usuario?.nombre} {datosPunto?.usuario?.apellido}  */}
                          { user?.rol?.rol == "Administrador"?
                           <Link to="/editar-parte">     
                           <button type="button" className="btn btn-outline-info btn-icon-text" onClick={ ()=>{ mostrarParteDiaUnico(datosPunto) } }>
                           <i className=" ti-receipt btn-icon-prepend"></i>                                                    
                             Editar Parte
                           </button>
                           
                           </Link>
                           :
                           <i className="text-muted">El parte solo puede ser editado por un administrador.</i>
                          
                          }
                         <hr className="hrNoticias"/>

                         {
                          datosPunto?.personalEditor ?
                          <i className="text-muted">El parte fue editado por {datosPunto?.personalEditor?.nombre} {datosPunto?.personalEditor?.apellido} el dia {fechaTexto(datosPunto?.updatedAt)}.</i>
                          :
                          null
                         }
                        </div> 

                        <div className="row">

                          <div className="col-lg-4 mb-4">
                            <div className="card cardParte h-100 border-start-lg border-start-primary">
                              <div className="card-body cardParte-body">
                                <div className="text-muted">Cambio Inicial:</div>
                                <div className="h3 my-2">
                                  $ {datosPunto?.cambioInicial}{" "}
                                </div>
                                {/*  <a className="text-arrow-icon " href="#!">
                              Ver
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                className="feather feather-arrow-right"
                              >
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </a> */}
                              </div>
                            </div>
                          </div>

                          <div className="col-lg-4 mb-4">
                            <div className="card cardParte h-100 border-start-lg border-start-secondary">
                              <div className="card-body cardParte-body">
                                <div className="text-muted">Recaudacion General</div>
                                <div
                                  className="h3 my-2 text-success"
                                >
                                  $ {formatNumber(valorTotalGeneral)}{" "}
                                  {/* <i className="ti-arrow-down"></i> */}
                                </div>
                                {/* <a
                              className="text-arrow-icon  text-secondary"
                              href="#!"
                            >
                              View payment history
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                className="feather feather-arrow-right"
                              >
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </a> */}
                              </div>
                            </div>
                          </div>

                          <div className="col-lg-4 mb-4">
                            <div className="card cardParte h-100 border-start-lg border-start-success">
                              <div className="card-body cardParte-body">
                                <div className="text-muted">Total En Caja</div>
                                <div className="h3 my-2">
                                  $ {formatNumber(datosPunto?.totalEnCaja)}
                                </div>

                                <div className="text-muted">Total Sistema</div>
                                <div
                                  className={
                                    datosPunto?.recaudacionTotal >=
                                    datosPunto?.totalEnCaja
                                      ? "h3 my-2 text-success"
                                      : "h3 my-2 text-danger"
                                  }
                                >
                                  $ {formatNumber(datosPunto?.recaudacionTotal)}{" "}
                                  {/* <i className="ti-arrow-down"></i> */}
                                </div>
                                {/* <a className="text-arrow-icon  text-success" href="#!">
                              Upgrade plan
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                className="feather feather-arrow-right"
                              >
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </a> */}
                              </div>
                            </div>
                          </div>
                          
                        </div>

                        <div className="card cardParte card-header-actions mb-4">
                          <div className="card-header cardParte-header">
                            Distribuidores Almacenados {datosPunto?.distribuidor?.length}
                            {/*  <button className="btn btn-sm btn-primary" type="button">Add Payment Method</button> */}
                          </div>
                          <div className="card-body cardParte-body px-0">
                            {datosPunto &&
                              datosPunto?.distribuidor?.map((data) => {
                                /* console.log(data) */
                                return (
                                  <>
                                    <div className="d-flex align-items-center justify-content-between px-4">
                                      <div className="d-flex align-items-center">
                                        <i className="ti-package fa-2x"></i>
                                        <div className="ms-4 mx-3">
                                          <div className="">
                                            {data?.nombre?.nombre} <strong style={{color:"#008621"}}>{data?.recaudacionRetirada == true ? "- Recaudación Retirada" : null}</strong>
                                          </div>
                                          <div className="text-xs text-muted">
                                            Productos Cargados:{" "}
                                            <strong>
                                              {data?.stock?.length}
                                            </strong>{" "}
                                            -- Producto Más Vendido:{" "}
                                            <strong>
                                              {data?.prodmasvendido?.nombre}
                                            </strong>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="ms-4 ">
                                        {/* <div className="badge bg-light text-dark me-3">
                                      Default
                                    </div> */}
                                        {idDistribuidor == data?._id ? (
                                          <a
                                            style={{
                                              color: "green",
                                              cursor: "pointer",
                                            }}
                                            onClick={() => {
                                              cargarTabla(
                                                data?._id,
                                                data?.nombre?.nombre,
                                                data?.stock,
                                                data?.nota
                                              );
                                            }}
                                          >
                                            Ocultar <i className="ti-arrow-up"></i>
                                          </a>
                                        ) : (
                                          <a
                                            style={{
                                              color: "blue",
                                              cursor: "pointer",
                                            }}
                                            onClick={() => {
                                              cargarTabla(
                                                data?._id,
                                                data?.nombre?.nombre,
                                                data?.stock,
                                                data?.nota
                                              );
                                            }}
                                          >
                                            Mostrar{" "}
                                            <i className="ti-arrow-down"></i>
                                          </a>
                                        )}
                                      </div>
                                    </div>
                                    
                                    <div className="d-flex align-items-center justify-content-between px-5">
                                      <div className="d-flex align-items-center">
                                        <div className="ms-4 mx-4">
                                            
                                          <div className="text-xs text-muted">
                                          <i className="ti-email"></i> {data?.nota}
                                            
                                          </div>
                                        </div>
                                      </div>
                                      
                                    </div>
                                    <hr />
                                  </>
                                );
                              })}
                          </div>
                        </div>

                        {dataTablaStock ? (
                          <>
                          <div className="card cardParte mb-4">
                            <div className="card-header cardParte-header">
                              Productos De:{" "}
                              <strong>{nombreDistribuidor}  </strong>
                              <div className="float-right">
                                <p>
                                  Total Recaudado :{" "}
                                  <strong className="text-success">
                                    $ {formatNumber(stockTotal)}
                                  </strong>
                                </p>
                              </div>
                            </div>
                            <div className="card-body cardParte-body p-0">
                              <div className="table-responsive">
                                <table className="table table-striped">
                                  <thead>
                                    <tr align="center">
                                      <th>Icono</th>
                                      <th>Nombre</th>
                                      <th>Peso</th>
                                      <th>Precio Vendido</th>
                                      <th>Stock Inicial</th>
                                      <th>Stock Final</th>
                                      <th>Unidad</th>
                                      <th>Total Vendido</th>
                                      <th>Recuadado</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {dataTablaStock?.map((stock) => {
                                      /* console.log(stock) */
                                      let vendido = parseInt(stock?.stockInicial - stock?.stockFinal);
                                      return (
                                        <tr align="center">
                                          <td className="py-1">
                                            <Tooltip
                                              title={stock?.producto?.nombre}
                                              className=""
                                            >
                                              <img
                                                src={stock?.producto?.img}
                                                alt="image"
                                              />
                                            </Tooltip>
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : ""
                                            }
                                          >
                                            {stock?.producto?.nombre}
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : ""
                                            }
                                          >
                                            {stock?.producto?.peso}
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : ""
                                            }
                                          >
                                            $ {stock?.precioProducto}
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : ""
                                            }
                                          >
                                            {stock?.stockInicial}
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : ""
                                            }
                                          >
                                            {stock?.stockFinal}
                                          </td>
                                          
                                          <td>
                                            <a>
                                              <label
                                                className={
                                                  stock?.totalRecaudado == 0
                                                    ? "badge badge-danger font-weight-bold"
                                                    : "badge badge-success"
                                                }
                                              >
                                                {stock?.unidadProducto}
                                              </label>
                                            </a>
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : "text-success"
                                            }
                                          >
                                            <strong>{vendido + " " + stock?.unidadProducto}</strong>
                                          </td>
                                          <td
                                            className={
                                              stock?.totalRecaudado == 0
                                                ? "text-danger font-weight-bold"
                                                : "text-success"
                                            }
                                          >
                                            <strong>
                                              ${" "}
                                              {stock?.totalRecaudado !== 0
                                                ? formatNumber(
                                                    stock?.totalRecaudado
                                                  )
                                                : "0.00"}
                                            </strong>
                                            {/* <button
                                            type="button"
                                            className="btn btn-inverse-success btn-icon"
                                          >
                                            <i className="ti-eye"></i>
                                          </button> */}
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>

                          <div className="card cardParte mb-4">
                            <div className="card-header cardParte-header">
                              Notas De:{" "}
                              <strong>{nombreDistribuidor}:  </strong>
                              <div >
                                <p>
                                {notaDistribuidor}
                                </p>
                              </div>
                            </div>
                            
                          </div>

                          <div>
                          <i className="text-muted float-right" >Creado por {datosPunto?.usuario?.nombre} {datosPunto?.usuario?.apellido}.</i>
                          </div>
                          </>
                        ) : null}
                      </div>
                    ) : null}
                  </>
                ) : (
                  
                 <>
                 <hr className="hrNoticias"/>
                 <div align="center">
                  <h3><strong>Datos Generales De Toda La Semana</strong></h3>
                 </div>
                 <hr/>
                  {/* <VerParteGeneral 
                    datosPunto={datosSemanales} 
                  /> */}
                   <div align="center">
                  <h3><strong>⚠️En Mantenimiento⚠️</strong></h3>
                 </div>
                 </>
                )}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </Container>
  );
};


/* <div
                    className="container"
                    align="center"
                    style={{ cursor: "pointer", color: "green" }}
                  >
                    <h3>
                      <i className="ti-hand-point-up"></i>Seleccionar Un Punto
                    </h3>
                  </div> */


/* VerParte.propTypes = {
  parte_dia: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  parteDia: state.parteDelDiaReducer,
  auth: state.auth,
});

export default connect(mapStateToProps,{mostrarParteDiaUnico})(VerParte);
