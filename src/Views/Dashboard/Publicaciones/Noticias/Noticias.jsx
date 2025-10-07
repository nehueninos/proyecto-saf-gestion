import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import "./StyleNoticias/Noticias.css";
import imgTest from "../../../../Components/Assets/Images/Test2.jpg";
import { Link } from "react-router-dom";


import Tooltip from "@mui/material/Tooltip";
import ModalAgregarNoticia from "./ModulosNoticias/ModalAgregarNoticia";
import { mostrarNoticias } from "../../../../Redux/Actions/noticia.action";
import parse from "html-react-parser";
import VerDetallesModal from "./ModulosNoticias/VerDetallesModal";
import Paginacion from "../../../../Components/Layouts/Paginacion/Paginacion";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import imgNoti from "../../../../Components/Assets/Images/Icons/Notis.webp";

import AssignmentIcon from "@mui/icons-material/Assignment";
import CampaignIcon from '@mui/icons-material/Campaign';

const Noticias = ({ mostrarNoticias, noticia: { noticias, loading } }) => {
  const [optSmModalDetalles, setOptSmModalDetalles] = useState(false);
  const [noticiaItem, setNoticiaItem] = useState();
  const toggleShowDetalles = (item) => {
    setOptSmModalDetalles(!optSmModalDetalles);
    setNoticiaItem(item);
  };

  const [optSmModalNuevaNoticia, setoptSmModalNuevaNoticia] = useState(false);
  const toggleShowNuevaNoticia = () => {
    setoptSmModalNuevaNoticia(!optSmModalNuevaNoticia);
  };

  const [limit, setLimit] = useState(4);
  const [skip, setSkip] = useState(0);
  const [nroPagina, setNroPagina] = useState(1);

  useEffect(() => {
    mostrarNoticias(limit, skip);
  }, []);

  //console.log(noticias)

  useEffect(() => {
    //console.log(skip)
    //console.log(totalProductos)
    if (noticias?.totalNoticias) {
      if (skip >= noticias?.totalNoticias) {
        setSkip(skip - limit);
        setNroPagina(nroPagina - 1);
      } else {
        mostrarNoticias(limit, skip);
      }
    }
  }, [skip]);

  const cambiarPagina = (e, page) => {
    setNroPagina(page);
    setSkip(noticias?.totalPages[page - 1]);
  };

  const [descNoticias, setDescNoticias] = useState("");

  useEffect(() => {
    if (noticias?.primeraNoticia?.descripcion) {
      let text = parse(noticias?.primeraNoticia?.descripcion.substring(0, 700));
      setDescNoticias(text);
    }
  }, [noticias]);

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="card">
            <div className="card-body">
              <div>
                <div className="float-right mx-2">
                  <Link to="/agregar-noticia">
                    <Tooltip title="Agregar Nueva Noticia..." className="">
                      <CampaignIcon style={{ color: "#78ae62" }} />
                    </Tooltip>
                  </Link>
                </div>
                <div className="float-right mx-2">
                  <Link to="/agregar-parte-prensa">
                    <Tooltip title="Agregar Parte de Prensa..." className="">
                      <AssignmentIcon style={{ color: "#78ae62" }} />
                    </Tooltip>
                  </Link>
                </div>
              </div>
              {loading ? (
                <div align="center">
                  <Spinner />
                </div>
              ) : (
                <div className="container">
                  <div>
                    <h3 className="my-4 card-title">
                      <img
                        src={imgNoti}
                        alt="logo"
                        style={{
                          width: "8vh",
                          position: "relative",
                          top: "-1vh",
                        }}
                      />{" "}
                      Todas las Noticias
                    </h3>
                  </div>
                  <div className="row">
                    {noticias?.primeraNoticia ? (
                      <>
                        <div className="col-md-8">
                          {/* 750x500 */}
                          {/* 750x450 */}
                          <img
                            style={{ width: "750px", height: "450px" }}
                            className="img-fluid"
                            src={noticias?.primeraNoticia?.img}
                            alt=""
                          />
                        </div>

                        <div className=" col-md-4">
                          <h3 className="my-3">
                            {noticias?.primeraNoticia?.titulo}{" "}
                          </h3>
                          <h6>{descNoticias}</h6>

                          <div className="float-right">
                            {noticias?.primeraNoticia?.publicado == true ? (
                              <label className="badge badge-success mx-2">
                                Publicado
                              </label>
                            ) : (
                              <label className="badge badge-danger mx-2">
                                Sin Publicar
                              </label>
                            )}

                            <button
                              type="button"
                              className="btn btn-inverse-success btn-icon"
                              onClick={() => {
                                toggleShowDetalles(noticias?.primeraNoticia);
                              }}
                            >
                              <i className="ti-eye"></i>
                            </button>
                          </div>
                        </div>
                      </>
                    ) : null}
                  </div>
                  <hr className="hrNoticias" />
                  <h3 className="my-4 card-title">
                    {" "}
                    <img
                      src={imgNoti}
                      alt="logo"
                      style={{
                        width: "8vh",
                        position: "relative",
                        top: "-1vh",
                      }}
                    />
                    Noticias Pasadas
                  </h3>

                  <div className="row">
                    {/* 500x300 */}
                    {noticias?.otrasNoticias?.length > 0 ? (
                      <react.Fragment key={"noti"}>
                        {noticias?.otrasNoticias?.map((item) => {
                          return (
                            <div
                              className="fondo col-md-3 col-sm-6 mb-4"
                              key={item?.uid}
                            >
                              <div className="img-container">
                                <img
                                  className="img-fluid img-noticia-fluid"
                                  src={item?.img}
                                  alt=""
                                />
                                <div className="texto-encima">
                                  {item?.publicado == true ? (
                                    <label className="badge badge-success">
                                      Publicado
                                    </label>
                                  ) : (
                                    <label className="badge badge-danger">
                                      Sin Publicar
                                    </label>
                                  )}
                                </div>
                                <div className="centrado">
                                  <button
                                    type="button"
                                    className="btn btn-inverse-success btn-icon"
                                    onClick={() => {
                                      toggleShowDetalles(item);
                                    }}
                                  >
                                    <i className="ti-eye"></i>
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </react.Fragment>
                    ) : (
                      <h3>No hay Noticias Cargadas...</h3>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div align="center">
              <div className="wrapper">
                <nav aria-label="Page navigation example">
                  <ul className="pagination">
                    <li className="page-item">
                      <button
                        className="page-link"
                        onClick={() => {
                          setSkip(skip - limit),
                            setNroPagina(parseInt(nroPagina - 1));
                        }}
                        type="button"
                        disabled={skip == 0 ? true : false}
                      >
                        Anterior
                      </button>
                    </li>
                    {/* <li className="page-item"><button type="button" className="page-link">{nroPagina}</button></li> */}
                    <Paginacion
                      nroPagina={nroPagina}
                      cambiarPagina={cambiarPagina}
                      totalPaginas={noticias?.totalPages}
                    />
                    <li className="page-item">
                      <button
                        type="button"
                        className="page-link"
                        onClick={() => {
                          setSkip(skip + limit),
                            setNroPagina(parseInt(nroPagina + 1));
                        }}
                        disabled={
                          skip >= noticias?.totalNoticias ? true : false
                        }
                      >
                        Siguiente
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
          <VerDetallesModal
            optSmModalDetalles={optSmModalDetalles}
            setOptSmModalDetalles={setOptSmModalDetalles}
            toggleShowDetalles={toggleShowDetalles}
            item={noticiaItem}
          />
          <ModalAgregarNoticia
            optSmModalNuevaNoticia={optSmModalNuevaNoticia}
            setoptSmModalNuevaNoticia={setoptSmModalNuevaNoticia}
            toggleShowNuevaNoticia={toggleShowNuevaNoticia}
          />
        </div>
        <Footer />
      </div>
    </Container>
  );
};

/* Noticias.propTypes = {
  mostrarNoticias: PropTypes.func.isRequired,
  noticias: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  noticia: state.noticiaReducer,
});

export default connect(mapStateToProps, { mostrarNoticias })(Noticias);
