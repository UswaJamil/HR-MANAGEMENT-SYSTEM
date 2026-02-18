import DashboardLayout from "../layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";

import personalInactive from "../assets/employees/personal.png";
import professionalInactive from "../assets/employees/professional.png";
import documentsActive from "../assets/employees/documents-active.png";
import accountInactive from "../assets/employees/account.png";

import uploadIcon from "../assets/employees/Button.png";

function Documents(){

const navigate = useNavigate();

return(

<DashboardLayout
title="Add New Employee"
subtitle="All Employee > Add New Employee"
>

<div style={styles.card}>

{/* Tabs */}
<div style={styles.tabs}>

<Tab
icon={personalInactive}
label="Personal Information"
onClick={()=>navigate("/employees/add")}
/>

<Tab
icon={professionalInactive}
label="Professional Information"
onClick={()=>navigate("/add-employee/professional")}
/>

<Tab
icon={documentsActive}
label="Documents"
active
onClick={()=>navigate("/add-employee/documents")}
/>

<Tab
icon={accountInactive}
label="Account Access"
onClick={()=>navigate("/add-employee/account")}
/>

</div>


{/* Upload Grid */}
<div style={styles.grid}>

<UploadBox title="Upload Appointment Letter"/>
<UploadBox title="Upload Salary Slips"/>
<UploadBox title="Upload Reliving Letter"/>
<UploadBox title="Upload Experience Letter"/>

</div>


{/* Buttons */}
<div style={styles.buttons}>

<button
style={styles.cancel}
onClick={()=>navigate("/employees")}
>
Cancel
</button>

<button
style={styles.next}
onClick={()=>navigate("/add-employee/account")}
>
Next
</button>

</div>

</div>

</DashboardLayout>

)}

export default Documents;



/* Upload box */

function UploadBox({title}:{title:string}){

return(

<div>

<p style={styles.label}>{title}</p>

<label style={styles.uploadBox}>

<img src={uploadIcon} style={styles.icon}/>

<p style={styles.uploadText}>
Drag & Drop or
<span style={styles.chooseFile}> choose file</span>
  to upload
</p>

<span style={styles.subtitle}>
Supported formats: .jpeg, pdf
</span>

<input
type="file"
style={styles.fileInput}
/>

</label>

</div>

)

}



/* Tab */

function Tab({icon,label,active=false,onClick}:any){

return(

<div
onClick={onClick}
style={{
...styles.tab,
...(active?styles.activeTab:{})
}}
>

<img src={icon} style={styles.tabIcon}/>
{label}

</div>

)

}



const styles={

card:{
background:"#fff",
padding:"20px",
borderRadius:"10px",
border:"1px solid rgba(162,161,168,0.2)",
width:"1080px"
},

tabs:{
display:"flex",
gap:"20px",
borderBottom:"1px solid rgba(162,161,168,0.2)",
marginBottom:"30px"
},

tab:{
display:"flex",
gap:"10px",
alignItems:"center",
paddingBottom:"8px",
cursor:"pointer"
},

activeTab:{
color:"#7152F3",
borderBottom:"3px solid #7152F3"
},

tabIcon:{
width:"24px"
},

grid:{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"20px"
},

uploadBox:{
border:"2px dashed rgba(113, 82, 243, 1)",
borderRadius:"10px",
padding:"30px",
textAlign:"center",
cursor:"pointer",
display:"block"
},

icon:{
width:"40px",
marginBottom:"10px"
},

label:{
marginBottom:"16px",
fontSize:"16px",
fontWeight:500
},

uploadText:{
fontSize:"14px",
marginBottom:"6px"
},

chooseFile:{
color:"#7152F3",
cursor:"pointer",
marginLeft:"4px",
fontWeight:500
},

subtitle:{
fontSize:"12px",
color:"rgba(162,161,168,1)"
},

fileInput:{
display:"none"
},

buttons:{
display:"flex",
justifyContent:"flex-end",
gap:"20px",
marginTop:"30px"
},

cancel:{
padding:"13px 20px",
backgroundColor:"#fff",
border:"1px solid rgba(162, 161, 168, 0.2)",
borderRadius:"10px",
cursor:"pointer"
},

next:{
padding:"13px 27px",
background:"#7152F3",
color:"#fff",
border:"none",
borderRadius:"10px",
cursor:"pointer"
}

};
