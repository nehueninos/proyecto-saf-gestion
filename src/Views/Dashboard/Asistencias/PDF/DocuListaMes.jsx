import {
  Document,
  Image,
  PDFViewer,
  Page,
  Text,
  View,
  StyleSheet,
  Font
} from "@react-pdf/renderer";
import React from "react";
import logo from "../../../../Components/Assets/Images/favicon3.png";
import cab from "../../../../Components/Assets/Images/pdfImgs/Imagen3.png";

// Register font
Font.register({ family: 'Helvetica-Bold',  fontWeight: 'bold' });
const styles = StyleSheet.create({
  table: {
    display: "table",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableCol: {
    width: "20%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  tableColPrincipal: {
    width: "20%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 1,
    borderTopWidth: 1,
    backgroundColor: "#2e4347",
    color: "white",
  },
  tableCell: {
    margin: "auto",
    marginTop: 5,
    fontSize: 10,
  },
  tableCellPrincipal: {
    margin: "auto",
    marginTop: 5,
    marginBottom: 4,
    fontSize: 10,
    fontWeight: "bold",
    fontFamily: 'Helvetica-Bold'
  },
  textoMes : {
    textTransform: "uppercase",
    textDecoration:"underline",
    fontSize: "25px",
    textAlign: "center",
    color: "#232323",
    fontWeight: "bold",
    fontFamily: 'Helvetica-Bold'
  }
});

const DocuListaMes = ({ archivados, nombreMes }) => {
  return (
    <Document>
      <Page size="A4">
        <View>
          <Image src={cab} alt="portada" />
        </View>

        {nombreMes ? (
          <Text  style={styles.textoMes}
          >
            MES DE: {nombreMes}
          </Text>
        ) : null}
        {archivados?.length > 0 ? (
          <>
            {archivados?.map((item) => {
              /* console.log(item) */
              let fecha = new Date(item?.fecha).toLocaleDateString("es-ES", {
                weekday: "long",
                year: "numeric",
                month: "short",
                day: "numeric",
              });
              const palabras = fecha.split(" ");
              for (let i = 0; i < palabras.length; i++) {
                palabras[i] =
                  palabras[i][0].toUpperCase() + palabras[i].substring(1);
              }
              const fechaMayusculas = palabras.join(" ");
              /*  console.log(item) */
              /* console.log(item?.punto) */
              return (
                <View key={"arc"}>
                  <View style={{ marginTop: "50px" }}>
                    <Text
                      style={{
                        fontSize: "25px",
                        textAlign: "center",
                        color: "#232323",
                        fontFamily: 'Helvetica-Bold'
                      }}
                    >
                      {item?.punto?.tipo == "PuntoBarrio"
                        ? item?.punto?.barrio
                        : item?.punto?.tipo == "PuntoInterior"
                        ? item?.punto?.barrio
                        : item?.punto?.nombre}
                    </Text>
                    <Text
                      style={{
                        fontSize: "15px",
                        textAlign: "center",
                        color: "#464646",
                        fontFamily: 'Helvetica-Bold'
                      }}
                    >
                      {fechaMayusculas}
                    </Text>
                  </View>
                  <View style={styles.table}>
                    <View style={styles.tableRow}>
                      <View style={styles.tableColPrincipal}>
                        <Text style={styles.tableCellPrincipal}>
                          NOMBRE Y APELLIDO
                        </Text>
                      </View>
                      <View style={styles.tableColPrincipal}>
                        <Text style={styles.tableCellPrincipal}>
                          ASISTENCIA
                        </Text>
                      </View>
                      <View style={styles.tableColPrincipal}>
                        <Text style={styles.tableCellPrincipal}>
                          HORA DE LLEGADA
                        </Text>
                      </View>
                      <View style={styles.tableColPrincipal}>
                        <Text style={styles.tableCellPrincipal}>
                          HORA DE SALIDA
                        </Text>
                      </View>
                      <View style={styles.tableColPrincipal}>
                        <Text style={styles.tableCellPrincipal}>
                          JUSTIFICACIONES
                        </Text>
                      </View>
                    </View>

                    {item?.lista?.length > 0 ? (
                      <View>
                        {item?.lista?.map((data) => {
                          return (
                            <View style={styles.tableRow}>
                              <View style={styles.tableCol}>
                                <Text style={styles.tableCell}>
                                  {data?.nombreCompleto}
                                </Text>
                              </View>
                              <View style={styles.tableCol}>
                                <Text style={styles.tableCell}>
                                  {data?.asistencia?.length > 0 ? (
                                    <>
                                      {data?.asistencia?.map((item) => {
                                        if (item?.presente == true) {
                                          return "Presente";
                                        } else if (item?.tardanza == true) {
                                          return "Tardanza";
                                        } else if (item?.falta == true) {
                                          return "Falta";
                                        } else {
                                          return "Sin Registro";
                                        }
                                      })}
                                    </>
                                  ) : (
                                    "Sin Registro"
                                  )}
                                </Text>
                              </View>
                              <View style={styles.tableCol}>
                                <Text style={styles.tableCell}>
                                  {data?.asistencia?.length > 0 ? (
                                    <>
                                      {data?.asistencia?.map((item) => {
                                        return item?.horaDeLlegada;
                                      })}
                                    </>
                                  ) : (
                                    "Sin Registro"
                                  )}
                                </Text>
                              </View>
                              <View style={styles.tableCol}>
                                <Text style={styles.tableCell}>
                                  {data?.asistencia?.length > 0 ? (
                                    <>
                                      {data?.asistencia?.map((item) => {
                                        return item?.horaDeSalida;
                                      })}
                                    </>
                                  ) : (
                                    "Sin Registro"
                                  )}
                                </Text>
                              </View>

                              <View style={styles.tableCol}>
                        <Text style={styles.tableCell}>
                          {data?.asistencia?.length > 0 ? (
                            <>
                              {data?.asistencia?.map((item) => {
                                if(item?.justificacionFalta){
                                  return item?.justificacionFalta;
                                }else{
                                  return "-"
                                }
                              })}
                            </>
                          ) : (
                            "-"
                          )}
                        </Text>
                      </View>
                            </View>
                          );
                        })}
                      </View>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </>
        ) : (
          <View>
            <Text>Error</Text>
          </View>
        )}
      </Page>
    </Document>
    /* </PDFViewer>
        </div> */
  );
};

export default DocuListaMes;
