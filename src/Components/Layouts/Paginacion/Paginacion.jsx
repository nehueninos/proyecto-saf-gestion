import React, { useEffect, useState } from "react";
import "./Paginacion.css";

const Paginacion = ({ nroPagina, totalPaginas }) => {
  /*   let totalPage =  */
  const [pagesTotal, setPagesTotal] = useState();
  useEffect(() => {
    if (totalPaginas) {
      setPagesTotal(totalPaginas.length);
    }
  }, [totalPaginas]);

  return (
    <div >
      
    <button  className="btn btn-info btnPaginas" disabled>
      {nroPagina} de {pagesTotal}
    </button>
    </div>
  );
};

export default Paginacion;
