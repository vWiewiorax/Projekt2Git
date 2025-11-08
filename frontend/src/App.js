import ComponentTop from "./components/componentTop"
import ComponentBottom from "./components/componentBottom"
import "bootstrap/dist/css/bootstrap.min.css"
import "./App.css"

export default function Home() {
  return (
    <main className="main-container">
      <h1>Dodaj Pracownika</h1>
      <ComponentTop />
      <ComponentBottom />
    </main>
  )
}
