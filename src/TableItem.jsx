function TableItem({ nama, nilai_pekanan, nilai_bulanan, nilai_akhir, kehadiran }) {
    const statuskelulusan = nilai_akhir >= 75 && kehadiran >= 80? "Lulus" : "Tidak Lulus";

return (
  <div style={{
        border: "1px solid #fff",
        padding: "12px",
        margin: "10px",
        borderRadius: "8px"
    }}>

    
    <tr>
        <td>{nama}</td>
        <td>Nilai Pekanan:{nilai_pekanan}</td>
        <td>Nilai Bulanan:{nilai_bulanan}</td>
        <td>Nilai Akhir:{nilai_akhir}</td>
        <td>kehadiran:{kehadiran}</td>
        <td>Status Kelulusan:{statuskelulusan}</td>
    </tr>

    </div>
)}


export default TableItem;