import * as yup from "yup";
import { Field, Form, Formik } from "formik";

import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import toolbar from "../../../../../Components/Hooks/toolbar";

import PropTypes from "prop-types";
import react, { useEffect, useRef, useState } from "react";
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
import "../StyleNoticias/AgregarNoticias2.css";

const AgregarNoticias = ({ guardarNoticia, mostrarNotificaciones }) => {
  const inputFileRef = useRef();

  const { quill, quillRef } = useQuill({
    modules: {
      toolbar: toolbar,
    },
  });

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
/*   console.log(quill) */

  const visualizarIMG = (e) => {
    setPreviewIMG(URL.createObjectURL(e.target.files[0]));
  };
  const handleChange = (e, editor) => {
    /* console.log(editor) */
    setDescripcionEditor(editor.getData());
  };

  useEffect(()=>{
    console.log(quill)
  },[quill])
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
    formData.append("publicado", true);
    formData.append("image", imagen);
      console.log(formData)
   /*  await guardarNoticia(formData); */
    /* mostrarNotificaciones(); */
    setIsLoading(false);
  };

  const formikRef = useRef();
  const schemaFormNoticia = yup.object().shape({
    titulo: yup.string().required("El titulo de la noticia es requerido"),
  });

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div class="container">
            <div class="row">
              <div class="col-md-5 mr-auto">
                <h2 className="tituloPortada">Portada</h2>
                <p class="mb-5">
                  Subir una foto para usar como portada o miniatura de la
                  noticia!
                </p>

                {/*   <ul class="list-unstyled pl-md-5 mb-5">
            <li class="d-flex text-black-noticia mb-2">
              <span class="mr-3"><span class="icon-map"></span></span> 34 Street Name, City Name Here, <br/> United States
            </li>
            <li class="d-flex text-black-noticia mb-2"><span class="mr-3"><span class="icon-phone"></span></span> +1 (222) 345 6789</li>
            <li class="d-flex text-black-noticia"><span class="mr-3"><span class="icon-envelope-o"></span></span> info@mywebsite.com </li>
          </ul> */}

                <div className="portadaNoticiaIMG">
                  <label
                    for="images"
                    class="drop-container-noticias"
                    id="dropcontainer"
                  >
                    <span class="drop-title-noticias">Subir Imagen</span>
                    <i className="ti-angle-down"></i>
                    <input
                      type="file"
                      id="images"
                      ref={inputFileRef}
                      onChange={(e) => {
                        visualizarIMG(e);
                      }}
                    />
                  </label>
                </div>

                <div className="containerPortadaNoticia" align="center">
                  <img
                    src={previewIMG}
                    alt="portada"
                    className="imgPortadaSRC"
                  />
                </div>
              </div>

              <div class="col-md-6">
                <Formik
                  enableReinitialize={true}
                  innerRef={formikRef}
                  initialValues={{
                    titulo: " "
                  }}
                  onSubmit={handleAdd}
                  validationSchema={schemaFormNoticia}
                >
                  {({ isSubmitting, dirty }) => (
                    <Form id="formAuthentication" className="form-group mb-5">
                      <div class="row">
                        <div class="col-md-12 form-group">
                          <label for="titulo" class="col-form-label">
                            Titulo
                          </label>
                          <Field
                            type="text"
                            class="form-control noticiaFormulario"
                            name="titulo"
                            id="titulo"
                          />
                          <MensajeErrorInput
                                    name="titulo"
                                    className="alert alert-danger"
                               />
                        </div>
                      </div>
                      {/* <div class="row">
              <div class="col-md-12 form-group">
                <label for="email" class="col-form-label">Email</label>
                <input type="text" class="form-control noticiaFormulario" name="email" id="email"/>
              </div>
            </div> */}

                      <div class="row">
                        <div class="col-md-12 form-group">
                          <label for="message" class="col-form-label">
                            Descripción
                          </label>
                          {/* <textarea class="form-control noticiaFormulario" name="message" id="message" cols="30" rows="7"></textarea> */}
                          <div className="editorLinea">
                            <div ref={quillRef} ></div>
                          </div>
                        </div>
                      </div>
                      <div class="row" align="center">
                        <div class="col-md-12">
                          <input
                            type="submit"
                            value="Enviar Noticia"
                            class="btn btn-primary rounded-0 py-2 px-4"
                            disabled={!dirty}
                          />
                          <span class="submittingBotonNoticias"></span>
                        </div>
                      </div>
                    </Form>
                  )}
                </Formik>
                {/*  <form class="mb-5" method="post" id="contactForm" name="contactForm">
           
          </form> */}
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
  AgregarNoticias
);
