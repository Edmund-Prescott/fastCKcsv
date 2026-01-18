import './App.css'
import CsvTransformer from './csvTransformer'

function App() {

  return (
    <>
    <h1>Manabox CSV export to Card Kingdom CSV import</h1>
    <div>Note, Card Kingdom uses unusual naming conventions for their card catalog. Not all cards with transfer perfectly.
    </div>
    <br></br>
    <CsvTransformer></CsvTransformer>
    </>
  )
}

export default App
