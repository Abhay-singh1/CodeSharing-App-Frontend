import './App.css';
import svg from './assets/NoteCodeLogo.svg'
import shareIcon from './assets/Share.svg'
import axios from 'axios'
import Editor, { DiffEditor, useMonaco, loader } from '@monaco-editor/react';
import {useState, useRef, useEffect} from 'react'
import { v4 as uuidv4 } from 'uuid';  
import { ToastContainer, toast, Bounce  } from 'react-toastify';


function App() {
  const [language, setLanguage] = useState("html")
  const [theme, setTheme] = useState("vs-light")
  const [ID, SetID] = useState("")
  const [functionCall, setFunctionCall] = useState('post')
  const [isDisabled, setIsDisabled] = useState(false)
    const [defaultCode, setDefaultCode] = useState(`<html>
  <head>
    <title>HTML Sample</title>
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <style type="text/css">
      h1 {
        color: #CCA3A3;
      }
    </style>
    <script type="text/javascript">
      alert("I am a sample... visit devChallengs.io for more projects");
    </script>
  </head>
  <body>
    <h1>Heading No.1</h1>
    <input disabled type="button" value="Click me" />
  </body>
</html>`)

  const editorRef = useRef(null);


  useEffect(()=>{
    if(window.location.pathname != '/'){
      SetID(window.location.pathname.replace("/", ""))
      setFunctionCall('put')
      setIsDisabled(true)
      fetchCode(window.location.pathname)
    }else{
      setFunctionCall('post')
      SetID(uuidv4())
    }
  },[])

  const fetchCode = async(id)=>{
    try {
      
      let res = await axios.get(`${process.env.BACKEND_URL}${id}`)
      setIsDisabled(true)
      setDefaultCode(res.data[0].code)
    } catch (error) {
      alert('Code not found')
    }

  }

  const postCode = async()=>{
    try {
      await axios.post(`${process.env.BACKEND_URL}${ID}`,{id : ID.replace("/", ""), language, code:(`${editorRef.current}`)})
      await navigator.clipboard.writeText(`${window.location.href}${ID}`)
      window.location.href = `/${ID}`
      toast("Link Copied", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      setFunctionCall('put')
    } catch (error) {
      console.log(error)
      alert("Unable to save")
    }
    
  }
  const putCode = async()=>{
    try {
      await axios.put(`${process.env.BACKEND_URL}${ID}`,{id : ID.replace('/', ""), code:`${editorRef.current}`})
      await navigator.clipboard.writeText(`${window.location.href}${ID}`)
      toast("Link Copied", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      
    } catch (error) {
      console.log(error)
      alert("Unable to save")
    }
    
  }



  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor.getValue();
  }

  function registerChange(value, event){
    setIsDisabled(false)
    editorRef.current =value;
  }


  return (
    <div className="App">
      <img src={svg} width={150}  alt='icon' />
      <div className='container-text'>
        <p className='tag-1'>Create & Share</p>
        <p className='tag-2'>Your Code easily</p>
      </div> 
       <ToastContainer />
      <div className="editor">
        <Editor className='editor-space' height="90vh" onMount={handleEditorDidMount} onChange={registerChange} defaultLanguage={language} theme={theme} defaultValue={defaultCode} />

        <div className='btn-grp'>
          <div className='select-div'>
            <select onChange={(e) => setLanguage(e.target.value)}>
              <option value="html">HTML</option>
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="json">JSON</option>
              <option value="cpp">C</option>
              <option value="css">CSS</option>
            </select>
            <select onChange={(e) => setTheme(e.target.value)}>
              <option value="vs-light">☀️ Light</option>
              <option value="vs-dark">🌑 Dark</option>
            </select>
          </div>
          <button onClick={functionCall==="post" ? postCode : putCode} style={{backgroundColor: isDisabled ? 'lightgrey': "#406AFF"}} disabled={isDisabled} className='share-btn'> <img src={shareIcon} /> Share</button>
        </div>
      </div>
    </div>
  );
}

export default App;
