import { useState } from "react"

export default function App() {
  const [jsonInput, setJsonInput] = useState("")
  const [resultado, setResultado] = useState("")

  const enviarJSON = async () => {
    try {
      const response = await fetch("https://decisiones-back.onrender.com/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: jsonInput
      })

      const data = await response.json()
      setResultado(JSON.stringify(data, null, 2))
    } catch (error) {
      setResultado("Error al enviar JSON")
    }
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Evaluación STEAM</h1>

      <textarea
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        placeholder="Pega aquí el JSON"
        rows="10"
        style={{ width: "100%", marginBottom: "20px" }}
      />

      <button onClick={enviarJSON}>
        Evaluar
      </button>

      <pre style={{ marginTop: "20px", background: "#f4f4f4", padding: "20px" }}>
        {resultado}
      </pre>
    </div>
  )
}