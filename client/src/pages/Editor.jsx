import React from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../App'
import { useEffect } from 'react'
import { useState } from 'react'
import { useRef } from 'react'
// import 


function Editor  () {


    const {id} = useParams()
    const [website, setWebsite] = useState(null)
    const [error,setError]=useState(null)
    const [code,setCode]=useState("")
    const [messages,setMessages]=useState([])
    const [prompt,setPrompt]=useState("")
    const frameRef = useRef(null);

    const handleUpdate=async()=>{
         // setMessages([])
    }
    useEffect(()=>{
        const handleGetWebsite=async()=>{
            try{
                const result =await axios.get(`${serverUrl}/api/website/get-by-id/${id}`,{withCredentials:true})
                setWebsite(result.data)
                setCode(result.data.latestCode)
                setMessages(result.data.conversation)

                
                console.log(result);
            }
            catch(error){
                console.log(error);
                setError(error.response?.data?.message || 'Failed to load website')
            }
        }
        handleGetWebsite()
    }, [id]);
    useEffect(() => {
    if(!frameRef.current || !code)return;
    const blob=new Blob([code],{type:"text/html"})
    const url=URL.createObjectURL(blob)
    frameRef.current.src=url
    return ()=>URL.revokeObjectURL(url)
    },[website?.latestCode])


    }

    if(error){
        return (
            <div className="h-screen flex items-center justify-center bg-black text-red-400">
                <p>{error}</p>
            </div>
        )
    }
    if(!website){
        return(
            <div className="h-screen flex items-center justify-center bg-black">
                <p>Loading...</p>

            </div>
        )
    }

  return (
    <div className="h-screen bg-black text-white flex">
      <aside className="w-90 border-r border-white/10 flex flex-col ">
        <Header />
        <Chat />
      </aside>
      <div className="flex-1 flex-col">
        <div className="h-14 px-4 flex justify-between items-center border-b border-white/10 bg-black/80">
            <span className='text-xs text-zinc-400'>Live Preview</span>
            <div className='flex gap-2'>
                <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-linear-to-r from-indigo-500 to-purple-500 text-sm font-semibold hover:scale-105 transition"><Rocket size={14}/> Deploy</button>
                <button className='p-2'><Code2 size={14}/> Code</button>
                <button className='p-2'><Monitor/></button>
            </div>

        </div>
      </div>
      <main className="flex-1 bg-black">
        <iframe
          title="Website preview"
          className="w-full h-full"
          srcDoc={website.latestCode}
          sandbox="allow-forms allow-modals allow-popups allow-same-origin allow-scripts"
        />
      </main>
    </div>
  )
  function Header(){
    return(
        <div className="h-14 px-4 flex items-center justify-between border-b border-white/10">
            <span className='font-semibold truncate'>
                {website.title}
            </span>
        </div>
    )
  }
  function Chat(){
    return(
        <>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((m,i)=>(
                <div key={i} className={`max-w-[85%] ${
                    m.role === 'user' ? 'ml-auto' : 'mr-auto'
                
                }`}>
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role ==="user" ?"bg-white text-black" : "bg-white/10 border-white/10 text-zinc-200"}`}>
                        {m.content}
                    </div>

                

                </div>
            ))}
            

        </div>
        <div className="p-3 border-t border-white/10">
                <div className="flex-gap-2">
                    <textarea row='1' placeholder='Describe Changes...' className='flex-1 resize-none rounded-2xl px-4 py-3 bg-white/5 border border-white/10 focus:outline-none'  name="" id="" onChange={(e)=>setPrompt(e.target.value)} value={prompt}></textarea>
                    <button className="px-4 py-3 rounded-2xl bg-white text-black"><Send size={14}/></button>
                    
                </div>
            </div>
        </>
        
    )
  }

export default Editor
