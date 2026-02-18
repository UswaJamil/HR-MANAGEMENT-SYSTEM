import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

/* ICONS */
import briefcaseIcon from "../assets/employees/professional.png";
import mailIcon from "../assets/employees/gmail.png";
import editIcon from "../assets/employees/edit-active.png";

import profileIcon from "../assets/employees/personal.png";
import profileActiveIcon from "../assets/profile-active.png";

import attendanceIcon from "../assets/sidebar/attendance.png";
import attendanceActiveIcon from "../assets/attendance-active.png";

import projectsIcon from "../assets/projects.png";
import projectsActiveIcon from "../assets/projects-active.png";

import leavesIcon from "../assets/sidebar/leaves.png";
import leavesActiveIcon from "../assets/sidebar/leaves-active.png";

/* TAB ICONS */
import personalIcon from "../assets/employees/personal.png";
import personalActiveIcon from "../assets/employees/personal-active.png";

import professionalIcon from "../assets/employees/professional.png";
import professionalActiveIcon from "../assets/employees/professional-active.png";

import documentsIcon from "../assets/employees/documents.png";
import documentsActiveIcon from "../assets/employees/documents-active.png";

import accountIcon from "../assets/employees/account.png";
import accountActiveIcon from "../assets/employees/account-active.png";

/* DOCUMENT ICONS */
import viewIcon from "../assets/employees/view.png";
import downloadIcon from "../assets/employees/download.png";


/* EMPLOYEE DATA */
const employee = {

  firstName: "Brooklyn",
  lastName: "Simmons",
  role: "Project Manager",
  email: "brooklyn.s@example.com",
  phone: "(702) 555-0122",
  dob: "July 14, 1995",
  gender: "Female",
  nationality: "America",
  address: "2464 Royal Ln. Mesa, New Jersey",
  city: "California",
  state: "United State",
  zip: "35624",
  maritalStatus: "Married",

  employeeId: "879912390",
  username: "brooklyn_simmons",
  employeeType: "Office",
  department: "Project Manager",
  designation: "Project Manager",
  workingDays: "5 Days",
  joiningDate: "July 10, 2022",
  officeLocation: "2464 Royal Ln. Mesa, New Jersey",

  slackId: "brooklyn_simmons",
  skypeId: "brooklyn_simmons",
  githubId: "brooklyn_simmons",

  image: "https://randomuser.me/api/portraits/women/44.jpg",
};


/* DOCUMENTS DATA */
const documents = [

  { name: "Appointment Letter.pdf" },
  { name: "Salary Slip_June.pdf" },
  { name: "Salary Slip_May.pdf" },
  { name: "Salary Slip_April.pdf" },
  { name: "Reliving Letter.pdf" },
  { name: "Experience Letter.pdf" },

];


function Details() {

  const [activeTab, setActiveTab] = useState("personal");
  const [activeSidebar, setActiveSidebar] = useState("profile");


  return (

    <DashboardLayout
      title="Brooklyn Simmons"
      subtitle="All Employee > Brooklyn Simmons"
    >

      <div style={styles.container}>


        {/* PROFILE CARD */}
        <div style={styles.profileCard}>

          <div style={styles.profileLeft}>

            <img src={employee.image} style={styles.profileImage} />

            <div>

              <div style={styles.name}>
                {employee.firstName} {employee.lastName}
              </div>

              <div style={styles.metaRow}>
                <img src={briefcaseIcon} style={styles.metaIcon}/>
                {employee.role}
              </div>

              <div style={styles.metaRow}>
                <img src={mailIcon} style={styles.metaIcon}/>
                {employee.email}
              </div>

            </div>

          </div>


          <button style={styles.editButton}>
            <img src={editIcon} style={styles.editIcon}/>
            Edit Profile
          </button>

        </div>



        {/* MAIN WRAPPER */}
        <div style={styles.mainWrapper}>


          {/* SIDEBAR */}
          <div style={styles.sidebarCard}>

            <SidebarItem
              label="Profile"
              active={activeSidebar === "profile"}
              icon={profileIcon}
              activeIcon={profileActiveIcon}
              onClick={() => setActiveSidebar("profile")}
            />

            <SidebarItem
              label="Attendance"
              active={activeSidebar === "attendance"}
              icon={attendanceIcon}
              activeIcon={attendanceActiveIcon}
            />

            <SidebarItem
              label="Projects"
              active={activeSidebar === "projects"}
              icon={projectsIcon}
              activeIcon={projectsActiveIcon}
            />

            <SidebarItem
              label="Leave"
              active={activeSidebar === "leave"}
              icon={leavesIcon}
              activeIcon={leavesActiveIcon}
            />

          </div>



          {/* CONTENT CARD */}
          <div style={styles.contentCard}>


            {/* TABS */}
            <div style={styles.tabsHeader}>

              <Tab title="Personal Information"
                active={activeTab==="personal"}
                icon={personalIcon}
                activeIcon={personalActiveIcon}
                onClick={()=>setActiveTab("personal")}
              />

              <Tab title="Professional Information"
                active={activeTab==="professional"}
                icon={professionalIcon}
                activeIcon={professionalActiveIcon}
                onClick={()=>setActiveTab("professional")}
              />

              <Tab title="Documents"
                active={activeTab==="documents"}
                icon={documentsIcon}
                activeIcon={documentsActiveIcon}
                onClick={()=>setActiveTab("documents")}
              />

              <Tab title="Account Access"
                active={activeTab==="account"}
                icon={accountIcon}
                activeIcon={accountActiveIcon}
                onClick={()=>setActiveTab("account")}
              />

            </div>


            <div style={styles.tabsDivider}/>


            <div style={styles.gridWrapper}>


              {/* PERSONAL */}
              {activeTab==="personal" && (
                <div style={styles.grid}>
                  <Info label="First Name" value={employee.firstName}/>
                  <Info label="Last Name" value={employee.lastName}/>
                  <Info label="Mobile Number" value={employee.phone}/>
                  <Info label="Email Address" value={employee.email}/>
                  <Info label="Date of Birth" value={employee.dob}/>
                  <Info label="Marital Status" value={employee.maritalStatus}/>
                  <Info label="Gender" value={employee.gender}/>
                  <Info label="Nationality" value={employee.nationality}/>
                  <Info label="Address" value={employee.address}/>
                  <Info label="City" value={employee.city}/>
                  <Info label="State" value={employee.state} noDivider/>
                  <Info label="Zip Code" value={employee.zip} noDivider/>
                </div>
              )}


              {/* PROFESSIONAL */}
              {activeTab==="professional" && (
                <div style={styles.grid}>
                  <Info label="Employee ID" value={employee.employeeId}/>
                  <Info label="User Name" value={employee.username}/>
                  <Info label="Employee Type" value={employee.employeeType}/>
                  <Info label="Email Address" value={employee.email}/>
                  <Info label="Department" value={employee.department}/>
                  <Info label="Designation" value={employee.designation}/>
                  <Info label="Working Days" value={employee.workingDays}/>
                  <Info label="Joining Date" value={employee.joiningDate}/>
                  <Info label="Office Location" value={employee.officeLocation} noDivider/>
                </div>
              )}


              {/* DOCUMENTS */}
              {activeTab==="documents" && (
                <div style={styles.documentsGrid}>
                  {documents.map((doc,i)=>(
                    <div key={i} style={styles.documentCard}>
                      {doc.name}
                      <div style={styles.documentActions}>
                        <img src={viewIcon} style={styles.documentIcon}/>
                        <img src={downloadIcon} style={styles.documentIcon}/>
                      </div>
                    </div>
                  ))}
                </div>
              )}


              {/* ACCOUNT ACCESS */}
              {activeTab==="account" && (
                <div style={styles.grid}>
                  <Info label="Email Address" value={employee.email}/>
                  <Info label="Slack ID" value={employee.slackId}/>
                  <Info label="Skype ID" value={employee.skypeId} noDivider/>
                  <Info label="Github ID" value={employee.githubId} noDivider/>
                </div>
              )}


            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
}

export default Details;


/* COMPONENTS */

function SidebarItem({label,active,icon,activeIcon}:any){
  return(
    <div style={{
      ...styles.sidebarItem,
      background:active?"#7C3AED":"transparent",
      color:active?"#fff":"#344054"
    }}>
      <img src={active?activeIcon:icon} style={styles.sidebarIcon}/>
      {label}
    </div>
  )
}

function Tab({title,active,icon,activeIcon,onClick}:any){
  return(
    <div onClick={onClick}
      style={{
        ...styles.tab,
        color:active?"#7C3AED":"#667085",
        borderBottom:active?"2px solid #7C3AED":"none"
      }}>
      <img src={active?activeIcon:icon} style={styles.tabIcon}/>
      {title}
    </div>
  )
}

function Info({label,value,noDivider}:any){
  return(
    <div style={{
      ...styles.infoRow,
      borderBottom:noDivider?"none":"1px solid rgba(162,161,168,0.1)"
    }}>
      <div style={styles.infoLabel}>{label}</div>
      <div style={styles.infoValue}>{value}</div>
    </div>
  )
}


/* KEEP YOUR EXISTING STYLES OBJECT UNCHANGED */


/* STYLES */
const styles: any = {

container: {
  width: "1080px",
    border: "1px solid #EAECF0",
    borderRadius: "10px",
},

profileCard: {
  background: "#fff",
 
  padding: "20px 0px 30px 0px",
  margin: "0 20px 31px 20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #EAECF0",

},

profileLeft: {
  display: "flex",
  gap: "16px",
  alignItems: "center",
},

profileImage: {
  width: "100px",
  height: "100px",
 borderRadius: "10px",
},

name: {
  fontSize: "24px",
  fontWeight: 600,
  marginBottom: "8px",
},

role: {
  fontSize: "16px",
  color: "rgba(22, 21, 28, 1)",
  marginBottom: "8px",
},

email: {
  fontSize: "16px",
  color: "rgba(22, 21, 28, 1)",
},

editButton: {
  background: "rgba(113, 82, 243, 1)",
  color: "#fff",
  border: "none",
  padding: "13px 20px",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",

},


mainWrapper: {
  display: "flex",
  gap: "30px",
},

sidebarCard: {
  width: "242px",
  height: "fit-content",
  background: "#fff",
  borderRadius: "10px",
  
  border: "1px solid rgba(162, 161, 168, 0.2)",
  marginLeft: "20px",
},

sidebarItem: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "16px 20px",
  borderRadius: "10px 10px 0px 0px",
  marginBottom: "16px",
  cursor: "pointer",
},

sidebarIcon: {
  width: "24px",
},

contentCard: {
  flex: 1,
  background: "#fff",

 
},

tabsHeader: {
  display: "flex",
  gap: "30px",
  
},

tabsDivider: {
  height: "1px",
  background: "rgba(162, 161, 168, 0.2)",
  margin: "0 20px 0px 0px",
},

tab: {
  display: "flex",
  fontSize: "16px",
  color: "rgba(22, 21, 28, 1)",
 
  gap: "10px",
  paddingBottom: "8px",
  cursor: "pointer",
},

tabIcon: {
  width: "24px",
  height: "24px",
},

gridWrapper: {
  padding: "0 20px 20px 0px",
},

grid: {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  columnGap: "20px",
},

infoRow: {
  padding: "20px 0px 10px 0px",
  borderBottom: "1px solid rgba(162, 161, 168, 0.1)",
},

infoLabel: {
  fontSize: "14px",
  color: "rgba(162, 161, 168, 1)",
  marginBottom: "6px",
},

infoValue: {
  fontSize: "16px",
  fontWeight: 300,
  marginTop: "5px",
  
},
metaRow: {
  display: "flex",
  
  gap: "10px",
  marginBottom: "8px",
},

metaIcon: {
  width: "20px",
  height: "20px",
},

editIcon: {
  width: "18px",
  height: "18px",
  marginRight: "10px",
},
documentsGrid: {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
  padding: "20px 20px 30px 0px",
},
documentCard: {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  border: "1px solid rgba(162,161,168,0.2)",
  borderRadius: "10px",

  padding: "14px 16px",

  background: "#fff",

  height: "48px",
},
documentActions: {
  display: "flex",
  alignItems: "center",
  gap: "16px",
},
documentIcon: {
  width: "22px",
  height: "22px",
  cursor: "pointer",
},
documentName: {
  fontSize: "16px",
  fontWeight: 300,
  color: "rgba(22,21,28,1)",
},


};
