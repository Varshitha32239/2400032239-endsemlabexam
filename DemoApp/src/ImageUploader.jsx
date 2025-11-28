import { useState, useEffect, useRef } from 'react'

const STORAGE_KEY = 'profile-image-dataurl'

export default function ImageUploader(){
  const [dataUrl, setDataUrl] = useState(null)
  const inputRef = useRef(null)

  useEffect(()=>{
    try{
      const saved = localStorage.getItem(STORAGE_KEY)
      if(saved) setDataUrl(saved)
    }catch(e){
      // ignore
    }
  },[])

  function onFile(e){
    const file = e.target.files && e.target.files[0]
    if(!file) return
    if(!file.type.startsWith('image/')){
      alert('Please select an image file')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev)=>{
      const url = ev.target.result
      setDataUrl(url)
      try{ localStorage.setItem(STORAGE_KEY, url) }catch(e){}
    }
    reader.readAsDataURL(file)
  }

  function clearImage(){
    setDataUrl(null)
    try{ localStorage.removeItem(STORAGE_KEY) }catch(e){}
    if(inputRef.current) inputRef.current.value = ''
  }

  return (
    <section className="uploader-root">
      <h2>Profile picture</h2>
      <div className="uploader-row">
        <div className="preview-circle">
          {dataUrl ? (
            <img src={dataUrl} alt="preview" />
          ) : (
            <span className="initials">?</span>
          )}
        </div>

        <div className="controls">
          <label className="btn primary" htmlFor="profile-input">Choose image</label>
          <input id="profile-input" ref={inputRef} type="file" accept="image/*" onChange={onFile} style={{display:'none'}} />
          <button className="btn secondary" onClick={clearImage}>Clear</button>
          <p className="muted">Select an image to preview and save it locally (no server).</p>
        </div>
      </div>
    </section>
  )
}
