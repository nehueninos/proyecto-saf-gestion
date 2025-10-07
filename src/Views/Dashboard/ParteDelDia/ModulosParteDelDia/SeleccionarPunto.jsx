import React, { useEffect, useState } from "react";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import "./StyleParte/SeleccionarPunto.css";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { mostrarPunto } from "../../../../Redux/Actions/puntos.action";
import { cambiarEstadoSemana } from "../../../../Redux/Actions/semanas.action";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import { Link } from "react-router-dom";
import "animate.css";

import imgPuntosFijos from "../../../../Components/Assets/Images/Puntos/PuntosFijos.webp";
import imgBarrio from "../../../../Components/Assets/Images/Puntos/Barrio.webp";
import imgInterior from "../../../../Components/Assets/Images/Puntos/Interior.webp";
import imgTrailers from "../../../../Components/Assets/Images/Puntos/Trailer.webp";
import Tooltip from "@mui/material/Tooltip";
const SeleccionarPunto = ({ mostrarPunto, punto: { puntos, loading }, semanas:{listaSemanas} }) => {
  useEffect(() => {
    mostrarPunto();
    cambiarEstadoSemana()
  }, []);

  /*    useEffect(()=>{
        console.log(puntos.length)
    },[puntos]) */

  const [mostrarCards, setMostrarCards] = useState(true);
  const [mostrarCardSemanas, setMostrarCardSemanas] = useState(false);
  const [tiposPunto, setTiposPuntos] = useState(null);

  const [idPunto, setIdPunto] = useState("");
  const [nombrePunto, setNombrePunto] = useState("");
  const [descrTipo, setDescTipo] = useState("");

/*   let listaSemanasArray = listaSemanas */

  const [todasSemanasActivas, setTodasSemanasActivas] = useState(false)
  const [semanaActiva, setSemanaActiva] = useState(null);
  const [semanasBloqueadas, setSemanasBloqueadas] = useState([]);

  const removeIndexSemana = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      //console.log(list)
      if (list[i]?.id === value) {
        /* console.log(list[i]) */
        return i;
      }
    }
  };

  const crearListasSemanas = async () => {
    let array = []
    
    for (let i = 0; i < listaSemanas?.length; i++) {
      if(listaSemanas[i]?.activo == true){
        setSemanaActiva(listaSemanas[i])
      }else{
        array.push(listaSemanas[i])
      }
    }
    setSemanasBloqueadas(array)
    /* const remove = await removeIndexSemana(listaSemanas, semanaDelMes); */
    /* console.log(remove) */
   /*  setSemanaActiva(listaSemanasArray[remove]);
    array.splice(remove, 1);
    setSemanasBloqueadas(array); */
    /* console.log(semanaActiva) */
  };

  /* console.log(semanaActiva) */
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="container py-5">
            <Link to="/parte-del-dia">
              <button
                type="button"
                className="btn btn-inverse-success btn-icon"
              >
                <i className="ti-arrow-left"></i>
              </button>
            </Link>
            <div align="center">
              <h2>Seleccionar Punto</h2>
            </div>
            {/* item?.tipo == "PuntoFijo" || item?.tipo == "PuntoBarrio" || item?.tipo == "PuntoInterior" */}
            {/* <div className="py-5">
              <div className="row">
                <div className="col-lg-9 mx-auto">
                  {loading || puntos?.length == 0 ? (
                    <div align="center">
                        <Spinner />
                    </div>
                  ) : (
                    <>
                      {puntos?.map((item) => {
                       
                        if(item?.mostrarPunto == true){
                          return (
                            <Link to={`/agregar-parte/${item.uid}/${item?.nombre}`} className="linkPagina" >
                              <div className="tarjetaContainer " >
                              <div className="card shadow mb-4"style={{ backgroundImage: `url("https://res.cloudinary.com/dabtnpikz/image/upload/v1684528432/PortadaPunto_admzdg.webp")` }}>
                                  <div className="card-body shadow-sm p-5 card-punto-select" >
                                  <h5 className="texto-card-punto"><strong>{item.nombre}</strong></h5>
                                  <p className="font-italic texto-card-punto">
                                      Barrio : <strong>{item.barrio}</strong>
                                  </p>
                                  </div>
                              </div>
                              </div>
                            </Link>
                          );
                        }
                      })}
                    </>
                  )}
                </div>
              </div>
            </div> */}
            <hr />
            {mostrarCardSemanas ? (
              <div>
                <div className="py-5">
                  <div align="center" className="my-2">
                    <button
                      type="button"
                      className="btn btn-inverse-info btn-icon mx-2"
                      onClick={() => {
                        setMostrarCardSemanas(false);
                      }}
                    >
                      <i className="ti-arrow-left"></i>
                    </button>

                    {
                      todasSemanasActivas == false ?
                      <Tooltip
                      title="Activar Las Semanas Bloqueadas"
                      arrow
                      placement="right"
                    >
                      <button
                      type="button"
                      className="btn btn-inverse-dark btn-icon mx-2"
                      onClick={()=>{setTodasSemanasActivas(true)}}
                    >
                      <i className="ti-unlock"></i>
                    </button>
                    </Tooltip>
                    :
                    <Tooltip
                    title="Bloquear Las Semanas Inactivas"
                    arrow
                    placement="right"
                  >
                    <button
                    type="button"
                    className="btn btn-inverse-danger btn-icon mx-2"
                    onClick={()=>{setTodasSemanasActivas(false)}}
                  >
                    <i className="ti-lock"></i>
                  </button>
                  </Tooltip>
                    }
                    
                  </div>
                  <div align="center" className="my-3">
                    <h6>
                      Se seleccionó el {descrTipo}:{" "}
                      <strong>{nombrePunto}</strong>
                    </h6>
                  </div>

                  <div align="center" className="my-3">
                    <h6>
                      Seleccionar La Semana Actual
                    </h6>
                  </div>

                  <div className="my-2" align="center">
                    <div className="row">
                      {/* Semana Activa */}
                      {semanaActiva ? (
                        <div className="tjSemanaActiva col my-3">
                          <h6 style={{textTransform: "uppercase", fontWeight: "bold"}}>{semanaActiva?.nombre}</h6>
                            <Link to={`/agregar-parte/${idPunto}/${nombrePunto}/${semanaActiva?.nroSemana}`}>
                            <div
                              className={
                                "cardSemanaActiva " + semanaActiva?.nombre
                              }
                            >

                            </div>
                        </Link>
                        
                          </div>
                      ) : null}
                    </div>
                  </div>

                  <div align="center">
                    <div class="col-md-10 ">
                      {
                        todasSemanasActivas == false ?
                        <div class="row ">
                        {semanasBloqueadas?.length > 0 ? (
                          <>
                            {semanasBloqueadas?.map((item) => {
                              /*  console.log(item) */
                              return (
                                <div class="col-xl-3 col-lg-6" key={item?.nroSemana}>
                                  <div
                                    class={
                                      "card cardSemana l-bg-cherry-" +
                                      item?.nombre +
                                      "-bloqueado"
                                    }
                                  >
                                    <div class="card-statistic-3 p-4"></div>
                                  </div>
                                </div>
                              );
                            })}
                          </>
                        ) : (
                          <Spinner />
                        )}
                      </div>
                      :
                      <div class="row ">
                        {semanasBloqueadas?.length > 0 ? (
                          <>
                            {semanasBloqueadas?.map((item) => {
                              /*  console.log(item) */
                              return (
                                <div class="col-xl-3 col-lg-6 animate__animated animate__pulse" key={item?.nroSemana}>
                                  <h6 style={{textTransform: "uppercase", fontWeight: "bold"}}>{item?.nombre}</h6>
                                  <Link to={`/agregar-parte/${idPunto}/${nombrePunto}/${item?.nroSemana}`}>
                                  <div
                                    class={
                                      "card cardSemana l-bg-cherry-" +
                                      item?.nombre
                                    }
                                  >
                                    <div class="card-statistic-3 p-4"></div>
                                    
                                  </div>
                                  </Link>
                                </div>
                              );
                            })}
                          </>
                        ) : (
                          <Spinner />
                        )}
                      </div>
                      }
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {mostrarCards ? (
                  <div className="my-2" align="center">
                    <div className="row">
                      {/* Puntos Fijos */}
                      <div className="tjPuntos col my-3">
                        <div
                          className="article-card-puntos animate__animated animate__fadeInUp"
                          onClick={() => {
                            setMostrarCards(false),
                              setTiposPuntos("PuntoFijo"),
                              setDescTipo("Punto Fijo");
                          }}
                        >
                          <div className="content">
                            <p className="subtituloPunto">
                              <strong>Seleccionar</strong>
                            </p>
                            <p className="tituloPunto">
                              <strong>PUNTOS FIJOS</strong>
                            </p>
                          </div>
                          <img
                            src={imgPuntosFijos}
                            alt="Puntos Fijos Foto"
                            className="fotoPuntosCategorias"
                          />
                        </div>
                      </div>
                      {/* Puntos Barrio */}
                      <div className="tjPuntos col my-3">
                        <div
                          className="article-card-puntos animate__animated animate__fadeInUp"
                          onClick={() => {
                            setMostrarCards(false),
                              setTiposPuntos("PuntoBarrio"),
                              setDescTipo("Punto Barrio");
                          }}
                        >
                          <div className="content">
                            <p className="subtituloPunto">
                              <strong>Seleccionar</strong>
                            </p>
                            <p className="tituloPunto">
                              <strong>BARRIOS</strong>
                            </p>
                          </div>
                          <img src={imgBarrio} alt="Barrios Foto" />
                        </div>
                      </div>
                      {/* Puntos Interior */}
                      <div className="tjPuntos col my-3">
                        <div
                          className="article-card-puntos animate__animated animate__fadeInUp"
                          onClick={() => {
                            setMostrarCards(false),
                              setTiposPuntos("PuntoInterior"),
                              setDescTipo("Punto Interior");
                          }}
                        >
                          <div className="content">
                            <p className="subtituloPunto">
                              <strong>Seleccionar</strong>
                            </p>
                            <p className="tituloPunto">
                              <strong>INTERIOR</strong>
                            </p>
                          </div>
                          <img src={imgInterior} alt="Interior Foto" />
                        </div>
                      </div>
                      {/* Puntos Trailers */}
                      <div className="tjPuntos col my-3">
                        <div
                          className="article-card-puntos animate__animated animate__fadeInUp"
                          onClick={() => {
                            setMostrarCards(false),
                              setTiposPuntos("PuntoTrailer"),
                              setDescTipo("Punto Trailer");
                          }}
                        >
                          <div className="content">
                            <p className="subtituloPunto">
                              <strong>Seleccionar</strong>
                            </p>
                            <p className="tituloPunto">
                              <strong>TRAILERS</strong>
                            </p>
                          </div>
                          <img src={imgTrailers} alt="Trailers Foto" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-5">
                    <div align="center" className="my-2">
                      <button
                        type="button"
                        className="btn btn-inverse-info btn-icon"
                        onClick={() => {
                          setMostrarCards(true), setTiposPuntos(null);
                        }}
                      >
                        <i className="ti-arrow-left"></i>
                      </button>
                    </div>
                    <div className="row">
                      <div className="col-lg-9 mx-auto">
                        {loading || puntos?.length == 0 ? (
                          <div align="center">
                            <Spinner />
                          </div>
                        ) : (
                          <>
                            {puntos?.map((item) => {
                              if (item?.mostrarPunto == true) {
                                if (item?.tipo == tiposPunto) {
                                  /* `/agregar-parte/${item.uid}/${item?.nombre}` */
                                  return (
                                    /* <Link to={`/agregar-parte/${item.uid}/${item?.nombre}`} className="linkPagina" key={item?.uid}> */
                                    <div
                                      className="tarjetaContainer animate__animated animate__flipInX"
                                      key={item?.uid}
                                      onClick={() => {
                                        setIdPunto(item?.uid),
                                          setNombrePunto(item?.nombre),
                                          setMostrarCardSemanas(true),
                                          crearListasSemanas();
                                      }}
                                    >
                                      <div
                                        className="card shadow mb-4 tarjetaPuntoSelector"
                                        style={{
                                          backgroundImage: `url("https://res.cloudinary.com/dabtnpikz/image/upload/v1695043791/BannerCalidad_xgcvru.jpg")`,
                                          objectFit: "cover"
                                        }}
                                      >
                                        <div className="card-body shadow-sm p-5 card-punto-select">
                                          <h5 className="texto-card-punto">
                                            <strong>{item.nombre}</strong>
                                          </h5>
                                          <p className="font-italic texto-card-punto">
                                            Barrio :{" "}
                                            <strong>{item.barrio}</strong>
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                    /* </Link> */
                                  );
                                }
                              }
                            })}
                          </>
                        )}
                      </div>
                    </div>
                    <div
                      align="center"
                      className="animate__animated animate__fadeInUpBig"
                    >
                      <h5>¿No Hay Puntos Activados?</h5>
                      <Link to="/Puntos">
                        <button className="btn btn-info btn-sm">
                          Activar Punto
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </Container>
  );
};

/* SeleccionarPunto.propTypes = {
  mostrarPunto: PropTypes.func.isRequired,
  puntos: PropTypes.object.isRequired,
  
}; */

const mapStateToProps = (state) => ({
  punto: state.puntosReducer,
  semanas: state.semanasReducer
});

export default connect(mapStateToProps, { mostrarPunto, cambiarEstadoSemana })(SeleccionarPunto);
