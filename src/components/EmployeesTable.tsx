import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FilterModal from "./FilterModal";

import searchIcon from "../assets/search.png";

import addIcon from "../assets/employees/add.png";
import filterIcon from "../assets/employees/filter.png";

import arrowDown from "../assets/arrow-down.png";
import arrowLeft from "../assets/employees/arrow-left.png";
import arrowRight from "../assets/employees/arrow-right.png";

import viewIcon from "../assets/employees/view.png";
import editIcon from "../assets/employees/edit.png";
import deleteIcon from "../assets/employees/delete.png";

import avatar1 from "../assets/avatars/avatar1.png";
import avatar2 from "../assets/avatars/avatar2.png";
import avatar3 from "../assets/avatars/avatar3.png";
import avatar4 from "../assets/avatars/avatar4.png";




/* ================= TYPES ================= */

interface Employee {
  id: string;
  name: string;
  avatar: string;
  department: string;
  designation: string;
  type: string;
  status: string;
}


/* ================= MOCK DATA ================= */

const employees: Employee[] = [

  {
    id: "345321231",
    name: "Darlene Robertson",
    avatar: avatar1,
    department: "Design",
    designation: "UI/UX Designer",
    type: "Office",
    status: "Permanent",
  },

  {
    id: "987890345",
    name: "Floyd Miles",
    avatar: avatar2,
    department: "Development",
    designation: "PHP Developer",
    type: "Office",
    status: "Permanent",
  },

  {
    id: "453367122",
    name: "Cody Fisher",
    avatar: avatar3,
    department: "Sales",
    designation: "Sales Manager",
    type: "Office",
    status: "Permanent",
  },

  {
    id: "345321232",
    name: "Dianne Russell",
    avatar: avatar4,
    department: "Sales",
    designation: "BDM",
    type: "Remote",
    status: "Permanent",
  },

  {
    id: "453678781",
    name: "Savannah Nguyen",
    avatar: avatar1,
    department: "Design",
    designation: "Design Lead",
    type: "Office",
    status: "Permanent",
  },

  {
    id: "009918765",
    name: "Jacob Jones",
    avatar: avatar2,
    department: "Development",
    designation: "Python Developer",
    type: "Remote",
    status: "Permanent",
  },

  {
    id: "238870122",
    name: "Marvin McKinney",
    avatar: avatar3,
    department: "Development",
    designation: "Sr. UI Developer",
    type: "Remote",
    status: "Permanent",
  },

  {
    id: "124335111",
    name: "Brooklyn Simmons",
    avatar: avatar4,
    department: "PM",
    designation: "Project Manager",
    type: "Office",
    status: "Permanent",
  },

  {
    id: "435540099",
    name: "Kristin Watson",
    avatar: avatar1,
    department: "HR",
    designation: "HR Executive",
    type: "Office",
    status: "Permanent",
  },

  {
    id: "009812890",
    name: "Kathryn Murphy",
    avatar: avatar2,
    department: "Development",
    designation: "React JS Developer",
    type: "Office",
    status: "Permanent",
  },

];


/* ================= COMPONENT ================= */

function EmployeesTable() {
  


  const navigate = useNavigate();
    const [showFilter, setShowFilter] = useState(false); // ✅ NEW STATE

  return (

    <div style={styles.wrapper}>

      <div style={styles.card}>
            {/* ✅ ADD THIS BLOCK */}
    {showFilter && (
      <FilterModal
        onClose={() => setShowFilter(false)}
        onApply={() => setShowFilter(false)}
      />
    )}

        {/* HEADER */}
        <div style={styles.header}>

          {/* SEARCH */}
          <div style={styles.searchBox}>

            <img src={searchIcon} style={styles.searchIcon} />

            <input
              placeholder="Search"
              style={styles.searchInput}
            />

          </div>


          {/* BUTTONS */}
          <div style={styles.buttons}>

            <button
              style={styles.addButton}

              onClick={() => navigate("/employees/add")}
            >
              <img src={addIcon} style={styles.buttonIcon} />
              Add New Employee
            </button>

                     <button
              style={styles.filterButton}
              onClick={() => setShowFilter(true)} // ✅ OPEN MODAL
            >
              <img src={filterIcon} style={styles.buttonIcon} />
              Filter
            </button>
          </div>

        </div>


        {/* TABLE */}
        <table style={styles.table}>

          <thead>

            <tr style={styles.theadRow}>
              
  

              <th style={styles.th}>Employee Name</th>
              <th style={styles.th}>Employee ID</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Designation</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Status</th>
              <th style={{...styles.th, textAlign:"center"}}>Action</th>

            </tr>

          </thead>

<tbody>

  {employees.map(emp => (

    <tr key={emp.id} style={styles.row}>

      {/* NAME */}
      <td style={styles.nameCell}>

        <img
          src={emp.avatar}
          style={styles.avatar}
        />

        {emp.name}

      </td>


      <td style={styles.cell}>{emp.id}</td>

      <td style={styles.cell}>{emp.department}</td>

      <td style={styles.cell}>{emp.designation}</td>

      <td style={styles.cell}>{emp.type}</td>


      {/* STATUS */}
      <td style={styles.cell}>

        <span style={styles.status}>
          {emp.status}
        </span>

      </td>


      {/* ACTIONS */}
      <td style={styles.actionsCell}>

        {/* VIEW */}
        <img
          src={viewIcon}
          style={{ ...styles.actionIcon, cursor: "pointer" }}
          onClick={() => navigate("/details")}
        />

        {/* EDIT */}
        <img
          src={editIcon}
          style={{ ...styles.actionIcon, cursor: "pointer" }}
        />

        {/* DELETE */}
        <img
          src={deleteIcon}
          style={{ ...styles.actionIcon, cursor: "pointer" }}
        />

      </td>

    </tr>

  ))}

</tbody>


        </table>


        {/* FOOTER */}
        <div style={styles.footer}>

          {/* LEFT */}
          <div style={styles.footerLeft}>

            Showing

            <div style={styles.dropdown}>
              10
              <img src={arrowDown} style={styles.dropdownArrow}/>
            </div>

          </div>


          {/* CENTER */}
          <div style={styles.footerCenter}>
            Showing 1 to 10 out of 60 records
          </div>


          {/* RIGHT */}
          <div style={styles.pagination}>

            <img src={arrowLeft} style={styles.pageArrow} />

            <div style={styles.activePage}>1</div>
            <div style={styles.page}>2</div>
            <div style={styles.page}>3</div>
            <div style={styles.page}>4</div>

            <img src={arrowRight} style={styles.pageArrow} />

          </div>

        </div>


      </div>

    </div>

  );

}

export default EmployeesTable;


/* ================= STYLES ================= */

const styles = {

wrapper:{
  
  display:"flex",

},


card:{
  background:"#fff",
  padding:"24px",
  borderRadius:"12px",
  border:"1px solid rgba(162,161,168,0.2)",
  width:"1080px",
},


header:{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  marginBottom:"24px",
},


searchBox:{
  display:"flex",
  alignItems:"center",
  border:"1px solid rgba(162,161,168,0.1)",
  borderRadius:"10px",
  padding:"13px 16px",
  width:"330px",
},


searchIcon:{
  width:"20px",
  marginRight:"10px",
},


searchInput:{
  border:"none",
  outline:"none",
  width:"100%",
  fontSize:"14px",
},


buttons:{
  display:"flex",
  gap:"16px",
},


buttonIcon:{
  width:"18px",
},


addButton:{
  display:"flex",
  alignItems:"center",
  gap:"10px",
  background:"#7152F3",
  color:"#fff",
  border:"none",
  padding:"12px 18px",
  borderRadius:"10px",
  cursor:"pointer",
},


filterButton:{
  display:"flex",
  alignItems:"center",
  gap:"10px",
  background:"#fff",
  border:"1px solid rgba(162,161,168,0.2)",
  padding:"12px 18px",
  borderRadius:"10px",
  cursor:"pointer",
},


table:{
  width:"100%",
  borderCollapse:"collapse",
},


theadRow:{
  color:"#A2A1A8",
  fontSize:"14px",
  textAlign:"left" as const,
},


th:{
  paddingBottom:"16px",
},


row:{
  borderTop:"1px solid rgba(162,161,168,0.1)",
},


nameCell:{
  display:"flex",
  alignItems:"center",
  gap:"10px",
  padding:"14px 0",
},


cell:{
  padding:"14px 0",
},


avatar:{
  width:"36px",
  height:"36px",
  borderRadius:"50%",
},


status:{
  background:"rgba(113,82,243,0.1)",
  color:"#7152F3",
  padding:"4px 10px",
  borderRadius:"6px",
  fontSize:"12px",
},


actionsCell:{
  padding:"14px 0",
  textAlign:"center" as const,
},


actionIcon:{
  width:"18px",
  margin:"0 6px",
  cursor:"pointer",
},


footer:{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  marginTop:"20px",
},


footerLeft:{
  display:"flex",
  gap:"10px",
  alignItems:"center",
},


footerCenter:{
  color:"#A2A1A8",
},


dropdown:{
  display:"flex",
  alignItems:"center",
  gap:"6px",
  border:"1px solid rgba(162,161,168,0.2)",
  padding:"4px 10px",
  borderRadius:"6px",
},


dropdownArrow:{
  width:"12px",
},


pagination:{
  display:"flex",
  gap:"10px",
  alignItems:"center",
},


page:{
  cursor:"pointer",
},


activePage:{
  background:"#7152F3",
  color:"#fff",
  padding:"4px 10px",
  borderRadius:"6px",
},


pageArrow:{
  width:"14px",
  cursor:"pointer",
},

};
