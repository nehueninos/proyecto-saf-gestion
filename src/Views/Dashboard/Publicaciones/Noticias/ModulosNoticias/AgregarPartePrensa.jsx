import * as yup from "yup";
import { Field, Form, Formik } from "formik";

import PropTypes from "prop-types";
import react, { useRef, useState } from "react";
import { connect } from "react-redux";

import MensajeErrorInput from "../../../../../Components/Layouts/Alertas/MensajeErrorInput";
import { guardarNoticia } from "../../../../../Redux/Actions/noticia.action.js";
import { mostrarNotificaciones } from "../../../../../Redux/Actions/notificaciones.action.js";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import classNameicEditor from "@ckeditor/ckeditor5-build-classic";
import Footer from "../../../../../Components/Layouts/Footers/Footer";
import Spinner from "../../../../../Components/Layouts/Spinners/Spinner";
import Container from "../../../../../Components/Layouts/Container/Container";
import { Link } from "react-router-dom";
import CameraEnhanceIcon from "@mui/icons-material/CameraEnhance";

import Tooltip from "@mui/material/Tooltip";

const AgregarPartePrensa = ({ guardarNoticia, mostrarNotificaciones }) => {
  const inputFileRef = useRef();
  const [descripcionEditor, setDescripcionEditor] = useState("");
  const [previewIMG, setPreviewIMG] = useState(
    "https://res.cloudinary.com/dabtnpikz/image/upload/v1684101476/lnYep_uu9k2n.png"
  );

  /* const strToBool = str => {
    switch(str) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        return;
    }
  }; */

  const visualizarIMG = (e) => {
    setPreviewIMG(URL.createObjectURL(e.target.files[0]));
  };
  const handleChange = (e, editor) => {
    setDescripcionEditor(editor.getData());
  };
  const [isLoading, setIsLoading] = useState(false);
  const handleAdd = async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    const imagen = inputFileRef.current.files[0];
    /*  const publicado = await strToBool(values.publicado)
    console.log() */
    /*  console.log(publicado) */

    formData.append("titulo", values?.titulo);
    formData.append("descripcion", descripcionEditor);
    formData.append("publicado", values.publicado);
    formData.append("image", imagen);
    /*   console.log(formData) */
    await guardarNoticia(formData);
    mostrarNotificaciones();
    setIsLoading(false);
  };

  const formikRef = useRef();
  const schemaFormNoticia = yup.object().shape({
    titulo: yup.string().required("El titulo de la noticia es requerida"),
  });

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className=" container-fluid  ">
            <div className="row justify-content-center">
              <div>
                <div className="card shadow-lg ">
                  <div className="row   justify-content-center text-center">
                    <div className="col-12 mt-3 ">
                      <br />
                      <h4 className="card-title">
                        <Link to="/noticias">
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
                        NUEVO PARTE DE PRENSA
                      </h2>
                      <hr />
                    </div>
                  </div>

                  <div class="container d-lg-flex">
                    <div class="box-1 ">
                      <div class="box-inner-1 pb-3 mb-3 ">
                        <div class="d-flex justify-content-between mb-3 userdetails">
                          <p class="fw-bold">Portada</p>
                          <button class="btn" type="file">
                            <Tooltip title="Agregar Portada..." className="">
                              <CameraEnhanceIcon style={{ color: "#78ae62" }} />
                            </Tooltip>
                          </button>
                        </div>
                        <div
                          id="my"
                          class="carousel slide carousel-fade img-details"
                          data-bs-ride="carousel"
                          data-bs-interval="2000"
                        >
                          <div class="carousel-inner">
                            <div class="carousel-item active">
                              <img
                                src="https://formosa28.com.ar/imagenes/20230726_100526.jpg"
                                class="d-block w-100"
                                style={{ borderRadius: "30px" }}
                              />
                            </div>
                          </div>
                        </div>
                        {/* <p class="dis info my-3">
                              Lorem ipsum dolor sit amet, consectetur adipisicing
                              elit. Cupiditate quos ipsa sed officiis odio
                            </p> */}
                      </div>
                    </div>

                    <div class="box-2">
                      <div class="box-inner-2">
                        <div>
                          <p class="fw-bold">Titulo Del Parte De Prensa</p>
                          {/* <p class="dis mb-3">
                            Complete
                          </p> */}
                        </div>
                        <form action="">
                          <div class="mb-3">
                            {/* <p class="dis fw-bold mb-2">Email address</p> */}
                            <input
                              class="form-control"
                              type="email"
                              placeholder="Ingresar el titulo..."
                            />
                          </div>

                          <div>
                           
                            <div class="my-3 cardname">
                              <p class="dis fw-bold mb-2">SubTitulo Del Parte De Prensa</p>
                              <input class="form-control" type="text" placeholder="Ingresar Subtitulo..."/>
                            </div>
                            
                          </div>
                        </form>
                      </div>
                    </div>

                    

                  </div>

                  <div className="container my-5 ">
                  <div className="">
                  <p class="fw-bold text-center">Parte De Prensa</p>
                                  <div className="content-select">
                                  <CKEditor
                                    editor={ classNameicEditor }
                                    placeholder="Ingresar la Noticia..."
                                    data=" "
                                    onChange={(e,editor) =>{ handleChange(e,editor)}}
                                    />
                                  </div>
                                  
                                </div>
                  </div>

                  <div className="container my-5 justify-content-center text-center">
                  <button className="btn btn-success">Guardar</button>
                  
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

/* AgregarNoticias.propTypes = {
    guardarNoticia: PropTypes.func.isRequired,
    mostrarNotificaciones: PropTypes.func.isRequired
  }; */

export default connect(null, { guardarNoticia, mostrarNotificaciones })(
  AgregarPartePrensa
);
