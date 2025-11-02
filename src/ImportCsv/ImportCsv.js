import React, {useCallback, useState, useContext} from 'react';
import {store} from '../Table/contact'
import {useDropzone} from 'react-dropzone'
import { addContactsController } from '../controllers/contactController'
import { parseCSV } from '../utils/csv'
import './style.css'



function ImportCsv() {
 const[arr , setArr]= useState()
const[popup, setpopup] = useContext(store)

const ProcessCsv= async (str)=>{
    // validate headers against server schema
    const firstLine = str.slice(0, str.indexOf('\n')).trim();
    const headers = firstLine.split(',').map(h => h.trim());
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:3003'}/schema/contacts`);
      const json = await res.json();
      const expected = (json.fields || ['name','designation','company','industry','email','phoneNumber','country']).map(h => h.toString());
      const missing = expected.filter(e => !headers.includes(e));
      const extra = headers.filter(h => !expected.includes(h));
      if (missing.length || extra.length) {
        alert(`CSV column mismatch. Missing: ${missing.join(', ') || 'none'}. Extra: ${extra.join(', ') || 'none'}`);
        return;
      }
    } catch (err) {
      console.warn('Could not validate CSV headers against server schema', err);
    }
    const parsed = parseCSV(str);
    onChange(parsed);
  }
  const onChange= async (e)=>{ 
    try{
      await addContactsController(e);
      setpopup(2);
    }catch(err){
      console.log(err.message);
    }
    console.log(e, "Hello");
  }
  

  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach((file) => {
      const reader = new FileReader()

      reader.onabort = () => console.log('file reading was aborted')
      reader.onerror = () => console.log('file reading has failed')
      reader.onload = () => {
      // Do whatever you want with the file contents
        const binaryStr = reader.result
        console.log(binaryStr)
      ProcessCsv(binaryStr)
      }
      reader.readAsText(file)
    })
    
  }, [])
  const {getRootProps, getInputProps} = useDropzone({onDrop})

  return (popup === 1)?(
    <div className='csv-file'>
    <div {...getRootProps()} className="fileSelect">
    <p className='upload_file'><i className="material-icons">upload_file</i></p>
      <h3>Import File</h3>
      <input {...getInputProps()}/>
      <p className='drop'>Drag & Drop a CSV File to</p>
        <p className='drop'>Upload</p>
    </div>
    <br/>
    <button className='file-cancel' onClick={()=>setpopup(0)}>cancel</button>
    </div>
  ):""
}
export default ImportCsv