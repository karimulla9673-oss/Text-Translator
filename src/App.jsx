import {useState} from "react";
import axios  from "axios"


function App() {
  const [textarea , setTextarea] = useState("");
  const [select, setSelect] = useState("")
  const [result,setResult] = useState("")

  const HandleTextTranslator = async () => {
        try{
        const options = {
        method: 'POST',
        url: 'https://google-translator9.p.rapidapi.com/v2',
        headers: {
          'x-rapidapi-key': 'd0a461d02dmsh76c057b0bc8c957p16a146jsn1dca6460495e',
          'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
          'Content-Type': 'application/json'
        },
        data: {
          q: `${textarea}`,
          source: 'en',
          target: `${select}`,
          format: 'text'
        }
      };

        const response = await axios.request(options)
        console.log(response?.data?.data?.translations?.[Number(0)]?.translatedText)
        setResult(response?.data?.data?.translations?.[Number(0)]?.translatedText)

      }catch (error) {
        console.log(error?.data)
        }
      }

  return(
      <div className = "h-screen w-screen bg-slate-200 flex items-center justify-center" >
        <div className = "flex items-center justify-center flex-col gap-y-10">
          <h1 className = "text-3xl text-zinc-700 font-bold">
            Text Translator
          </h1>
          <div className = "flex items-center justify-center flex-col gap-y-5">
            <textarea  name = "text" className = "bg-white h-30 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2" onChange = { (e) => setTextarea(e.target.value)}/>
            <textarea name = "input-text" className = "bg-white h-30 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2" value = {result} readOnly />
          </div>


          <div>
            <label htmlFor = "options">Converted Into: </label>
            <select name = "value" className = "bg-white px-2 py-1 rounded-lg border bordr-zinc-700 outline-none cursor-pointer" onChange = {(e) => setSelect(e.target.value)}>
              <option value = ""> Select</option>
              <option value = "hi">Hindhi</option>
              <option value = "bn">Bengali</option>

            </select>
          </div>

          <div>

            <button className = "bg-slate-700 text-slate-100 mx-auto w-[500px] py-2 rounded-lg cursor-pointer" onClick = {HandleTextTranslator}>Translate</button>
          </div>


        </div>

      </div>
  )
}

export default App