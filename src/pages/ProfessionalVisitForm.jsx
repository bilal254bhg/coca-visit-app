import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaUserAlt, FaBuilding, FaCalendarAlt, FaIdCard, FaPaperPlane } from "react-icons/fa";
import DatePicker from "react-datepicker";
import toast, { Toaster } from "react-hot-toast";
import confetti from "canvas-confetti";
import "react-datepicker/dist/react-datepicker.css";
import "../stayles/visitForm.css";

const ProfessionalVisitForm = () => {

const [step,setStep] = useState(1);

const [formData,setFormData] = useState({
nomComplet:"",
cin:"",
societe:"",
fonction:"",
date:null,
heure:"",
personne:"",
motif:""
})

const [errors,setErrors] = useState({})

const validateStep = () =>{

let newErrors = {}

if(step===1){

if(!formData.nomComplet)
newErrors.nomComplet="Nom obligatoire"

if(!formData.cin)
newErrors.cin="CIN obligatoire"

}

if(step===2){

if(!formData.societe)
newErrors.societe="Entreprise obligatoire"

if(!formData.fonction)
newErrors.fonction="Fonction obligatoire"

}

if(step===3){

if(!formData.date)
newErrors.date="Date obligatoire"

if(!formData.motif)
newErrors.motif="Motif obligatoire"

}

setErrors(newErrors)

return Object.keys(newErrors).length===0

}

const nextStep=()=>{

if(validateStep()){
setStep(step+1)
}

}

const prevStep=()=>{

setStep(step-1)

}

const handleSubmit=(e)=>{

e.preventDefault()

if(validateStep()){

confetti({
particleCount:120,
spread:70,
origin:{y:0.6},
colors:["#e60000","#ffffff"]
})

toast.success("Demande envoyée avec succès")

}
}

return (

<div className="form-page-container">

<Navbar/>

<Toaster position="top-right"/>

<div className="form-header-bg">

<div className="breadcrumb">
Accueil &gt; Demande de visite &gt; <span>Visiteur Professionnel</span>
</div>

</div>

<main className="form-main-content">

<div className="form-card">

<section className="form-inputs-section">

<div className="form-title-group">

<div className="floating-icon">💼</div>

<div>
<h2>Demande <span className="text-red">Professionnelle</span></h2>
<p>Coca-Cola Maroc : Excellence et Partenariat</p>
</div>

</div>

{/* STEPS */}

<div className="form-steps">

<div className={`step ${step>=1?"active":""}`}>1</div>
<div className="line"></div>

<div className={`step ${step>=2?"active":""}`}>2</div>
<div className="line"></div>

<div className={`step ${step>=3?"active":""}`}>3</div>

</div>

<form className="visit-grid-form" onSubmit={handleSubmit}>

{/* STEP 1 */}

{step===1 && (

<>

<div className="input-group">

<label><FaUserAlt/> Nom complet</label>

<input
type="text"
placeholder="Votre nom"
onChange={(e)=>setFormData({...formData,nomComplet:e.target.value})}
/>

{errors.nomComplet && <span className="error-msg">{errors.nomComplet}</span>}

</div>

<div className="input-group">

<label><FaIdCard/> Numéro CIN</label>

<input
type="text"
placeholder="Votre CIN"
onChange={(e)=>setFormData({...formData,cin:e.target.value})}
/>

{errors.cin && <span className="error-msg">{errors.cin}</span>}

</div>

<button type="button" className="btn-submit-creative" onClick={nextStep}>
Suivant →
</button>

</>

)}

{/* STEP 2 */}

{step===2 && (

<>

<div className="input-group">

<label><FaBuilding/> Société</label>

<input
type="text"
placeholder="Entreprise"
onChange={(e)=>setFormData({...formData,societe:e.target.value})}
/>

{errors.societe && <span className="error-msg">{errors.societe}</span>}

</div>

<div className="input-group">

<label>Fonction</label>

<select
onChange={(e)=>setFormData({...formData,fonction:e.target.value})}
>

<option value="">Choisir</option>
<option>Manager</option>
<option>Technicien</option>
<option>Client</option>

</select>

{errors.fonction && <span className="error-msg">{errors.fonction}</span>}

</div>

<div style={{display:"flex",gap:"10px"}}>

<button type="button" className="btn-submit-creative" onClick={prevStep}>
← Retour
</button>

<button type="button" className="btn-submit-creative" onClick={nextStep}>
Suivant →
</button>

</div>

</>

)}

{/* STEP 3 */}

{step===3 && (

<>

<div className="input-group">

<label><FaCalendarAlt/> Date visite</label>

<DatePicker
selected={formData.date}
onChange={(date)=>setFormData({...formData,date})}
placeholderText="Choisir date"
/>

{errors.date && <span className="error-msg">{errors.date}</span>}

</div>

<div className="input-group full-width">

<label><FaPaperPlane/> Motif</label>

<textarea
rows="3"
placeholder="Motif de la visite"
onChange={(e)=>setFormData({...formData,motif:e.target.value})}
/>

{errors.motif && <span className="error-msg">{errors.motif}</span>}

</div>

<div style={{display:"flex",gap:"10px"}}>

<button type="button" className="btn-submit-creative" onClick={prevStep}>
← Retour
</button>

<button type="submit" className="btn-submit-creative">
Envoyer la demande
</button>

</div>

</>

)}

</form>

</section>

{/* IMAGE PANEL */}

<aside className="creative-side-panel">

<img
src="https://storage.letudiant.fr/mediatheque/letudiant/2/9/2753929-le-visiteur-medical-informe-les-professionnels-de-la-sante-sur-les-produits-pharmaceutiques-ou-medicaux-632x421.jpg"
alt="Professional"
className="side-img"
/>

<div className="overlay-gradient"></div>

<div className="side-content-creative">

<div className="info-glass-card">

<h4>✨ Conseils</h4>

<p>Vérifiez vos informations pour accélérer votre demande.</p>

</div>

</div>

</aside>

</div>

</main>


<Footer/>
</div>

)

}

export default ProfessionalVisitForm