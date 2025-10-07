import {
  Document,
  Image,
  PDFViewer,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import React from "react";
import logo from "../../../../Components/Assets/Images/favicon3.png";
import cab from "../../../../Components/Assets/Images/pdfImgs/Imagen3.png";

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
    width: "17%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  tableColPrincipal: {
    width: "17%",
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
  },
});

const DocuAsistencias = ({ puntoAsistencia, fechaAsistencia, lista }) => {
  return (
    /* <div style={{ height: "100vh" }}>
        <PDFViewer style={{ width: "100%", height: "90vh" }}> */
    <Document>
      <Page size="A4">
        <View>
          <Image src={cab} alt="portada" />
        </View>

        <View style={{ marginTop: "50px" }}>
          <Text
            style={{
              fontSize: "25px",
              textAlign: "center",
              color: "#232323",
            }}
          >
            {puntoAsistencia ? puntoAsistencia : "Error Al Cargar"}
          </Text>
          <Text
            style={{
              fontSize: "15px",
              textAlign: "center",
              color: "#464646",
            }}
          >
            {fechaAsistencia ? fechaAsistencia : "Error Al Cargar"}
          </Text>
        </View>

        <View style={{ marginTop: "25px", flex: 1, alignItems: "center" }}>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={styles.tableColPrincipal}>
                <Text style={styles.tableCellPrincipal}>NOMBRE</Text>
              </View>
              <View style={styles.tableColPrincipal}>
                <Text style={styles.tableCellPrincipal}>ASISTENCIA</Text>
              </View>
              <View style={styles.tableColPrincipal}>
                <Text style={styles.tableCellPrincipal}>LLEGADA</Text>
              </View>
              <View style={styles.tableColPrincipal}>
                <Text style={styles.tableCellPrincipal}>SALIDA</Text>
              </View>
              <View style={styles.tableColPrincipal}>
                <Text style={styles.tableCellPrincipal}>JUSTIFICACION</Text>
              </View>
            </View>
            {lista?.length > 0 ? (
              <>
                {lista?.map((data) => {
                  /* console.log(data) */
                  return (
                    <View style={styles.tableRow} key={data.nombreCompleto}>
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
              </>
            ) : null}
          </View>
        </View>
      </Page>
    </Document>
    /* </PDFViewer>
      </div> */
  );
};

export default DocuAsistencias;
