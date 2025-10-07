import React, { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import Container from "../../../../Components/Layouts/Container/Container";
import { Field, Form, Formik } from "formik";
import * as yup from "yup";
import Tooltip from "@mui/material/Tooltip";

import MensajeErrorInput from "../../../../Components/Layouts/Alertas/MensajeErrorInput";
import { fetchRegistroUsuario, mostrarRoles } from "../../../../Redux/Actions/registroUsuario.action";
import { mostrarPunto } from "../../../../Redux/Actions/puntos.action"

const AgregarNuevoUsuario = ({mostrarPunto,mostrarRoles, fetchRegistroUsuario, punto: { puntos }, listaRol: {listaRoles} }) => {

   useEffect(() => {
    mostrarPunto();
    mostrarRoles()
  }, []);

  const formikRef = useRef();
  const inputFileRef = useRef();


  const schemaFormUser = yup.object().shape({
    nombre: yup.string().min(3, "Nombre Incorrecto (Minimo 3 caracteres)").required("El nombre del usuario es requerido"),
    apellido: yup.string().required("El apellido del usuario es requerido"),
    gmail: yup.string().email('Correo Invalido').required("El correo del usuario es requerido"),
    contrasena: yup.string().min(5, "Contraseña Incorrecta (Minimo 5 caracteres)").max(15, "Contraseña Incorrecta (Maximo 15 caracteres)").required("La contraseña del usuario es requerida"),
    descripcion: yup.string().required("La descripcion del usuario es requerida")
  });

  const [visualizarImg, setVisualizarImg] = useState("https://res.cloudinary.com/dabtnpikz/image/upload/v1687900284/Perfil2_wm2qxf.webp")

  const cambiarImagen = (e) => {
    setVisualizarImg(URL.createObjectURL(e.target.files[0]))
  }

  const [isLoading, setIsLoading] = useState(false)
  const handleAdd = async (values) => {
    setIsLoading(true)
    const formData = new FormData();

    let  ubicacion =  {
      puntoFijo: values.puntos
    }

    let imagen = inputFileRef.current.files[0]

    /* console.log(values) */
    formData.append("nombre", values.nombre);
    formData.append("apellido", values.apellido);
    formData.append("correo", values.gmail);
    formData.append("password", values.contrasena);
    formData.append("description", values.descripcion);
    formData.append("ubicacion", JSON.stringify(ubicacion));
    formData.append("image", imagen);
    formData.append("rol", values.roles);

    /* console.log(formData) */
    await fetchRegistroUsuario(formData)
    setIsLoading(false)
  };

  const [mostrarContrasena, setMostrarContrasena] = useState(true)
  const [tipoContrasena, setTipoContrasena] = useState("password")

  const verContrasena = (value) => {
    if(value == true){
      setTipoContrasena("text")
      setMostrarContrasena(false)
    }else{
      setTipoContrasena("password")
      setMostrarContrasena(true)
    }
  }

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                  <h4 className="card-title">Agregar Nuevo Usuario</h4>
                </div>

                <div className="container rounded bg-white mt-5 mb-5">
                  <div className="row">
                    <div className="col-md-3 border-right">
                      <div className="profileSaf-img">
                        <img
                          src={visualizarImg}
                        />
                        <div className="file-selectSaf my-2" id="src-file1" >
                            <input ref={inputFileRef} type="file" name="src-file1" aria-label="Archivo" onChange={(e)=>{cambiarImagen(e)}}/>
                         </div>
                      </div>
                    </div>
                    <Formik
                      enableReinitialize={true}
                      innerRef={formikRef}
                      initialValues={{
                        nombre: "",
                        apellido: "",
                        gmail: "",
                        contrasena: "",
                        descripcion: "",
                        roles: "",
                        puntos: "",
                      }}
                      onSubmit={handleAdd}
                      validationSchema={schemaFormUser}
                    >
                      {({ isSubmitting, dirty }) => (
                        <>
                          <div className="col-md-5 border-right">
                            <Form>
                              <div className="p-3 py-5">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                  <h4 className="text-right">Datos Personales</h4>
                                </div>
                                <div className="row mt-2">
                                  <div className="col-md-6">
                                    <label className="labels">Nombres</label>
                                    <Field
                                      type="text"
                                      className="form-control"
                                      placeholder="Ingresar Nombres"
                                      name="nombre"
                                    />
                                     <MensajeErrorInput
                                      name="nombre"
                                      className="alert alert-danger"
                                    />
                                  </div>
                                  <div className="col-md-6">
                                    <label className="labels">Apellidos</label>
                                    <Field
                                      type="text"
                                      className="form-control"
                                      placeholder="Ingresar Apellidos"
                                      name="apellido"
                                    />
                                    <MensajeErrorInput
                                      name="apellido"
                                      className="alert alert-danger"
                                    />
                                  </div>
                                </div>
                                <div className="row mt-3 py-2">
                                  <div className="col-md-12">
                                    <label className="labels">
                                      Correo Electronico
                                    </label>
                                    <Field
                                      type="email"
                                      className="form-control"
                                      placeholder="Ingresar el Correo"
                                      name="gmail"
                                    />
                                    <MensajeErrorInput
                                      name="gmail"
                                      className="alert alert-danger"
                                    />
                                  </div>
                                  <div className="col-md-12 py-2">
                                    <label className="labels">Contraseña</label>
                                    <Tooltip title={mostrarContrasena ? "Mostrar Contraseña" : "Ocultar Contraseña"} >
                                    <i className= {mostrarContrasena ? "ti-eye mx-2 text-success" : "ti-eye mx-2 text-danger"}
                                    style={{cursor:"pointer"}} 
                                    onClick={()=>{verContrasena(mostrarContrasena)}}></i>
                                    </Tooltip>
                                   
                                    <Field
                                      type={tipoContrasena}
                                      className="form-control"
                                      placeholder="Ingresar La Contraseña"
                                      name="contrasena"
                                      
                                    />
                                    
                                    <MensajeErrorInput
                                      name="contrasena"
                                      className="alert alert-danger"
                                    />
                                  </div>
                                  <div className="col-md-12 py-2">
                                    <label className="labels">Descripcion</label>
                                    <Field
                                      type="text"
                                      className="form-control"
                                      placeholder="Agregar Una Descripcion"
                                      name="descripcion"
                                    />
                                    <MensajeErrorInput
                                      name="descripcion"
                                      className="alert alert-danger"
                                    />
                                  </div>
                                  <div className="col-md-12 py-2">
                                    <label className="labels">Rol De Usuario</label>
                                    <Field
                                      as="select"
                                      className="form-control"
                                      placeholder="enter address line 2"
                                      name="roles"

                                    >
                                      <option value="" disabled>
                                        Seleccionar un Rol
                                      </option>
                                      {listaRoles?.length > 0 && listaRoles?.map((item)=>{
                                      return(
                                        <option value={item?.uid} key={item?.uid}>
                                          {item?.rol}
                                        </option>
                                      )
                                     })}
                                    </Field>
                                    <MensajeErrorInput
                                      name="roles"
                                      className="alert alert-danger"
                                    />
                                  </div>
                                </div>
                                {/* <div className="row mt-3">
                          <div className="col-md-6">
                            <label className="labels">Country</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="country"
                              value=""
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="labels">State/Region</label>
                            <input
                              type="text"
                              className="form-control"
                              value=""
                              placeholder="state"
                            />
                          </div>
                        </div> */}
                        {
                          isLoading ?
                          <div align="center">
                            <Spinner/>
                          </div>
                          :
                          <div className="mt-5 text-center">
                          <button
                            className="btn btn-primary profile-button"
                            type="submit"
                          >
                            Guardar Nuevo Usuario
                          </button>
                        </div>
                        }
                               
                              </div>
                            </Form>
                          </div>

                          <div className="col-md-4">
                            <Form>
                              <div className="p-3 py-5">
                                <div className="d-flex justify-content-between align-items-center experience">
                                  <span>Ubicaciones</span>
                                  {/* <span className="border px-3 p-1 add-experience">
                            <i className="fa fa-plus"></i>Agregar Punto
                          </span> */}
                                </div>
                                <br />
                                <div className="col-md-12">
                                  <label className="labels">
                                    Seleccionar Punto
                                  </label>
                                  <Field
                                    as="select"
                                    className="form-control"
                                    placeholder="Punto Fijo"
                                    name="puntos"
                                  >
                                    <option value="" disabled>
                                        Seleccionar un Punto
                                      </option>
                                     {puntos.length > 0 && puntos?.map((item)=>{
                                      if(item?.tipo == "PuntoFijo"){
                                        return(
                                          <option value={item?.uid} key={item?.uid}>
                                            {item?.nombre}
                                          </option>
                                        )
                                      }
                                     })}
                                  </Field>
                                  <MensajeErrorInput
                                      name="puntos"
                                      className="alert alert-danger"
                                    />
                                </div>
                                <br />
                              </div>
                            </Form>
                          </div>
                        </>
                      )}
                    </Formik>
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

/* AgregarNuevoUsuario.propTypes = {
  fetchRegistroUsuario:  PropTypes.func.isRequired,
  mostrarRoles:  PropTypes.func.isRequired,
  mostrarPunto: PropTypes.func.isRequired,
  puntos: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  auth: state.auth,
  punto: state.puntosReducer,
  listaRol: state.registroUsuarioReducer,
});

export default connect(mapStateToProps,{fetchRegistroUsuario, mostrarPunto, mostrarRoles})(AgregarNuevoUsuario);
