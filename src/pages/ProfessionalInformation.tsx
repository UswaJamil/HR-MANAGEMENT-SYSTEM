import DashboardLayout from "../layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";

import personalInactive from "../assets/employees/personal.png";
import professionalActive from "../assets/employees/professional-active.png";
import documentsInactive from "../assets/employees/documents.png";
import accountInactive from "../assets/employees/account.png";

import arrowDown from "../assets/arrow-down.png";
import calendarIcon from "../assets/employees/calendar.png";

function ProfessionalInformation() {

  const navigate = useNavigate();

  return (
    <DashboardLayout
      title="Add New Employee"
      subtitle="All Employee > Add New Employee"
      showGreetingIcon={false}
    >
      <div style={styles.card}>

        {/* Tabs */}
        <div style={styles.tabs}>

          <Tab
            icon={personalInactive}
            label="Personal Information"
            onClick={() => navigate("/employees/add")}
          />

          <Tab
            icon={professionalActive}
            label="Professional Information"
            active
            onClick={() => navigate("/add-employee/professional")}
          />

          <Tab
            icon={documentsInactive}
            label="Documents"
            onClick={() => navigate("/add-employee/documents")}
          />

          <Tab
            icon={accountInactive}
            label="Account Access"
            onClick={() => navigate("/add-employee/account")}
          />

        </div>

        {/* Form */}
        <div style={styles.form}>

          <div style={styles.row}>
            <input placeholder="Employee ID" style={styles.input}/>
            <input placeholder="User Name" style={styles.input}/>
          </div>

          <div style={styles.row}>
            <div style={styles.inputIconWrapper}>
              <input placeholder="Select Employee Type" style={styles.input}/>
              <img src={arrowDown} style={styles.icon}/>
            </div>

            <input placeholder="Email Address" style={styles.input}/>
          </div>

          <div style={styles.row}>
            <div style={styles.inputIconWrapper}>
              <input placeholder="Select Department" style={styles.input}/>
              <img src={arrowDown} style={styles.icon}/>
            </div>

            <input placeholder="Enter Designation" style={styles.input}/>
          </div>

          <div style={styles.row}>
            <div style={styles.inputIconWrapper}>
              <input placeholder="Select Working Days" style={styles.input}/>
              <img src={arrowDown} style={styles.icon}/>
            </div>

            <div style={styles.inputIconWrapper}>
              <input placeholder="Select Joining Date" style={styles.input}/>
              <img src={calendarIcon} style={styles.icon}/>
            </div>
          </div>

          <div style={styles.inputIconWrapper}>
            <input placeholder="Select Office Location" style={styles.input}/>
            <img src={arrowDown} style={styles.icon}/>
          </div>

          {/* Buttons */}
          <div style={styles.buttons}>

            <button
              style={styles.cancel}
              onClick={() => navigate("/employees")}
            >
              Cancel
            </button>

            <button
              style={styles.next}
              onClick={() => navigate("/add-employee/documents")}
            >
              Next
            </button>

          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}

export default ProfessionalInformation;



/* Tab component */

function Tab({
  icon,
  label,
  active=false,
  onClick
}:{
  icon:string;
  label:string;
  active?:boolean;
  onClick?:()=>void;
}){
  return(
    <div
      onClick={onClick}
      style={{
        ...styles.tab,
        ...(active ? styles.activeTab : {})
      }}
    >
      <img src={icon} style={styles.tabIcon}/>
      {label}
    </div>
  )
}



/* Styles (UNCHANGED) */

const styles = {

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
  alignItems:"center",
  gap:"10px",
  paddingBottom:"8px",
  fontSize:"16px",
  cursor:"pointer"
},

activeTab:{
  color:"#7152F3",
  borderBottom:"3px solid #7152F3"
},

tabIcon:{
  width:"24px"
},

form:{
  display:"flex",
  flexDirection:"column",
  gap:"20px"
},

row:{
  display:"flex",
  gap:"20px"
},

input:{
  width:"100%",
  padding:"16px",
  borderRadius:"10px",
  border:"1px solid rgba(162,161,168,0.2)",
  fontSize:"16px"
},

inputIconWrapper:{
  position:"relative",
  width:"100%"
},

icon:{
  position:"absolute",
  right:"14px",
  top:"50%",
  transform:"translateY(-50%)",
  width:"24px"
},

buttons:{
  display:"flex",
  justifyContent:"flex-end",
  gap:"20px",
  marginTop:"10px"
},

cancel:{
  padding:"13px 20px",
  border:"1px solid rgba(162,161,168,0.2)",
  borderRadius:"10px",
  background:"#fff",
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
