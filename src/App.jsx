
import './App.css'
import TableItem from './Tableitem';

function App() {
const dataSiswa = [
 { nama: "Ahmad", nilai_pekanan: 80, nilai_bulanan: 85, nilai_akhir: 82, kehadiran: 90 },
 { nama: "Siti", nilai_pekanan: 70, nilai_bulanan: 65, nilai_akhir: 68, kehadiran: 85 },
 { nama: "Umar", nilai_pekanan: 90, nilai_bulanan: 92, nilai_akhir: 91, kehadiran: 75 },
 { nama: "Fatimah", nilai_pekanan: 88, nilai_bulanan: 85, nilai_akhir: 86, kehadiran: 100 }
];


  return (
    <>
<table style={{border: "3px solid #fff"}}>
  <thead>
  </thead>
<tbody>
    {dataSiswa.map((santri, index) =>(
            <TableItem key={index} {...santri} />
          ))
          }
</tbody>
</table>

    </>
  )
}

export default App
