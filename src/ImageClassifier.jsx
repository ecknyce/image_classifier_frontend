import React, {useState} from "react";

export default function ImageClassifier(){
    const [selectedFile,setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [prediction,setPrediction] = useState(null);
    const [loading , setLoading] = useState(null);
    const [error,setError] = useState(null);
    const API_URL = "https://image-classifier-b29n.onrender.com/predict"


    const handleFileChange = (e) =>{
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
            setPrediction(null)
            setError(null)
        }
    }

    const handleSubmit = async (e) =>{
        e.preventDefault()
        if (!selectedFile) return;

        setLoading(true)
        setError(null)

        const formData = new FormData();
        formData.append('file',selectedFile)

        try{
            const response = await fetch(API_URL,{
                method: "POST",
                body:formData,
            })

            if (!response.ok){
                const errorData = await response.json();
                throw new Error(errorData.detail || "Prediction Failed")
            }

            const data = await response.json()
            setPrediction(data)
        } catch (err) {
            setError(err.message)

        } finally {
            setLoading(false)
        }
    }

    return (
         <div style={{maxWidth:'500px',margin:'2rem auto', fontFamily:'sans-serif',padding:'1rem'}}>
            <h2>Image Classifier</h2>
            <form onSubmit={handleSubmit}>
                <input type="file" accept="image/*" onChange={handleFileChange}/>
                {preview && (
                    <div style={{margin:'1rem 0'}}>
                        <img src={preview} alt="Preview" style={{width:'80%',maxHeight:'300px',objectFit:'contain',borderRadius:'8px'}}/>
                    </div>
                )}
                <button type="submit" disabled={!selectedFile || loading} 
                    style={{width: '100%', padding:'0.75rem',marginTop:'0.5rem',cursor:'pointer'}}
                >
                    {loading ? "Classifying..." : "Classify Image"}
                </button>
            </form>
            {error && (
                <div style={{color: 'red',marginTop:'1rem'}}>
                    <strong>Error: </strong> {error}
                </div>
            )}

            {prediction && (
                <div style={{marginTop: '1.5rem',padding: '1rem', border:'1px solid #ccc', borderRadius:'8px'}}>
                    <h3>Results</h3>
                    <p><strong>Prediction: </strong> {prediction.prediction}</p>
                </div>
            )}
            
         </div>
    )

}