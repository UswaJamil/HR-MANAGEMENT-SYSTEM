import DashboardLayout from "../layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";

import personalActive from "../assets/employees/personal.png";
import professionalInactive from "../assets/employees/professional.png";
import documentsInactive from "../assets/employees/documents.png";
import accountInactive from "../assets/employees/account.png";

import uploadIcon from "../assets/employees/upload.png";
import calendarIcon from "../assets/employees/calendar.png";
import arrowDown from "../assets/arrow-down.png";

function AddEmployee() {

  const navigate = useNavigate();

  return (
    <DashboardLayout
      title="Add New Employee"
      subtitle="All Employee > Add New Employee"
    >

      <div style={styles.card}>

        {/* Tabs */}
        <div style={styles.tabs}>

          <Tab
            icon={personalActive}
            label="Personal Information"
            active
            onClick={() => navigate("/employees/add")}
          />

          <Tab
            icon={professionalInactive}
            label="Professional Information"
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

          {/* Upload */}
          <div style={styles.uploadBox}>
            <img src={uploadIcon} style={styles.uploadIcon} />
          </div>


          {/* Row 1 */}
          <div style={styles.row}>
            <input placeholder="First Name" style={styles.input}/>
            <input placeholder="Last Name" style={styles.input}/>
          </div>


          {/* Row 2 */}
          <div style={styles.row}>
            <input placeholder="Mobile Number" style={styles.input}/>
            <input placeholder="Email Address" style={styles.input}/>
          </div>


          {/* Row 3 */}
          <div style={styles.row}>

            <div style={styles.inputIconWrapper}>
              <input placeholder="Date of Birth" style={styles.input}/>
              <img src={calendarIcon} style={styles.inputIcon}/>
            </div>

            <div style={styles.inputIconWrapper}>
              <input placeholder="Marital Status" style={styles.input}/>
              <img src={arrowDown} style={styles.inputIcon}/>
            </div>

          </div>


          {/* Row 4 */}
          <div style={styles.row}>

            <div style={styles.inputIconWrapper}>
              <input placeholder="Gender" style={styles.input}/>
              <img src={arrowDown} style={styles.inputIcon}/>
            </div>

            <div style={styles.inputIconWrapper}>
              <input placeholder="Nationality" style={styles.input}/>
              <img src={arrowDown} style={styles.inputIcon}/>
            </div>

          </div>


          {/* Address */}
          <input placeholder="Address" style={styles.inputFull}/>


          {/* Row 5 */}
          <div style={styles.row}>

            <div style={styles.inputIconWrapper}>
              <input placeholder="City" style={styles.input}/>
              <img src={arrowDown} style={styles.inputIcon}/>
            </div>

            <div style={styles.inputIconWrapper}>
              <input placeholder="State" style={styles.input}/>
              <img src={arrowDown} style={styles.inputIcon}/>
            </div>

            <div style={styles.inputIconWrapper}>
              <input placeholder="ZIP Code" style={styles.input}/>
              <img src={arrowDown} style={styles.inputIcon}/>
            </div>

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
              onClick={() => navigate("/add-employee/professional")}
            >
              Next
            </button>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default AddEmployee;



/* TAB COMPONENT */

function Tab({
  icon,
  label,
  active = false,
  onClick
}: {
  icon: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {

  return (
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
  );
}



/* STYLES (UNCHANGED) */

const styles = {

card:{
  background:"#fff",
  padding:"24px",
  borderRadius:"10px",
  border:"1px solid rgba(162, 161, 168, 0.2)",
  width:"1080px"
},

tabs:{
  display:"flex",
  gap:"20px",
  borderBottom:"1px solid rgba(162, 161, 168, 0.2)",
  marginBottom:"30px"
},

tab:{
  display:"flex",
  gap:"10px",
  alignItems:"center",
  paddingBottom:"8px",
  color:"rgba(22, 21, 28, 1)",
  fontWeight:500,
  cursor:"pointer",
  fontSize:"16px"
},

activeTab:{
  color:"#7152F3",
  borderBottom:"3px solid #7152F3"
},

tabIcon:{
  width:"24px",
  height:"24px"
},

form:{
  display:"flex",
  flexDirection:"column",
  gap:"20px"
},

uploadBox:{
  width:"100px",
  height:"100px",
  border:"1px solid rgba(162,161,168,0.2)",
  borderRadius:"10px",
  display:"flex",
  alignItems:"center",
  justifyContent:"center",
  background:"rgba(162,161,168,0.05)"
},

uploadIcon:{
  width:"24px"
},

row:{
  display:"flex",
  gap:"20px"
},

input:{
  width:"100%",
  padding:"16px",
  borderRadius:"10px",
  border:"1px solid rgba(162, 161, 168, 0.2)",
  fontSize:"16px",
  color:"rgba(162, 161, 168, 0.8)"
},

inputFull:{
  padding:"16px",
  borderRadius:"10px",
  border:"1px solid rgba(162, 161, 168, 0.2)",
  fontSize:"16px"
},

inputIconWrapper:{
  position:"relative",
  width:"100%"
},

inputIcon:{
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
  border:"1px solid rgba(162, 161, 168, 0.2)",
  background:"#fff",
  borderRadius:"10px",
  cursor:"pointer",
  fontSize:"16px"
},

next:{
  padding:"13px 27px",
  background:"rgba(113, 82, 243, 1)",
  color:"#fff",
  border:"none",
  borderRadius:"10px",
  cursor:"pointer"
}

};
