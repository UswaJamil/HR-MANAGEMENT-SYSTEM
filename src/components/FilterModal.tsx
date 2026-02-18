import searchIcon from "../assets/search.png";

interface FilterModalProps {
  onClose: () => void;
  onApply: () => void;
}

function FilterModal({ onClose, onApply }: FilterModalProps) {

  return (

    <div style={styles.overlay}>

      <div style={styles.modal}>
<div style={styles.titleContainer}>
  <h3 style={styles.title}>Filter</h3>
</div>


        {/* SEARCH */}
      <div style={styles.searchBox}>

  <img
    src={searchIcon}
    style={styles.searchIcon}
  />

  <input
    placeholder="Search Employee"
    style={styles.searchInput}
  />

</div>


        {/* DEPARTMENT */}
        <p style={styles.label}>Department</p>

        <div style={styles.checkboxGrid}>

          <Checkbox label="Design" defaultChecked />
          <Checkbox label="HR" />
          <Checkbox label="Sales" />
          <Checkbox label="Business Analyst" />
          <Checkbox label="Project Manager" defaultChecked />

          <Checkbox label="Java" defaultChecked />
          <Checkbox label="Python" defaultChecked />
          <Checkbox label="React JS" />
          <Checkbox label="Account" />
          <Checkbox label="Node JS" />

        </div>

        {/* SELECT TYPE */}
        <p style={styles.label}>Select Type</p>

        <div style={styles.radioGroup}>
          <Radio label="Office" />
          <Radio label="Work from Home" />
        </div>

        {/* BUTTONS */}
        <div style={styles.buttons}>

          <button style={styles.cancel} onClick={onClose}>
            Cancel
          </button>

          <button style={styles.apply} onClick={onApply}>
            Apply
          </button>

        </div>

      </div>

    </div>

  );

}

export default FilterModal;




function Checkbox({
  label,
  defaultChecked = false
}: {
  label: string;
  defaultChecked?: boolean;
}) {

  return (
    <label style={styles.checkboxLabel}>

      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        style={styles.checkbox}
      />

      {label}

    </label>
  );

}




/* Radio component */

function Radio({ label }: { label: string }) {

  return (
    <label style={styles.checkboxLabel}>
      <input type="radio" name="type"/>
      {label}
    </label>
  );

}



/* STYLES */

const styles = {

overlay:{
  position:"fixed" as const,
  top:0,
  left:0,
  right:0,
  bottom:0,
  background:"rgba(0,0,0,0.4)",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  zIndex:1000
},

modal:{
  background:"#fff",
  width:"383px",
  padding:"24px",
  borderRadius:"22px",
  height:"540px",
},



search:{
  width:"100%",
  padding:"13px 16px",
  borderRadius:"10px",
  border:"1px solid rgba(162, 161, 168, 0.1)",
  marginBottom:"20px",
  color:"rgba(162, 161, 168, 0.1)",
},

label:{
  fontSize:"16px",
  fontWeight:500,
  marginBottom:"16px",

},

checkboxGrid:{
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"10px",
  marginBottom:"10px"
},

checkboxLabel:{
  fontSize:"16px",
  display:"flex",
  gap:"12px",
  alignItems:"center",
  cursor:"pointer"
},

radioGroup:{
  display:"flex",
  gap:"16px",
  marginBottom:"30px"
},

buttons:{
  display:"flex",
  justifyContent:"flex-end",
  gap:"11px"
},

cancel:{
  padding:"13px 54px",
  borderRadius:"10px",
  border:"1px solid rgba(162, 161, 168, 0.2)",
  background:"#fff",
  cursor:"pointer",
  fontSize:"16px"
},

apply:{
  padding:"13px 60px",
  borderRadius:"10px",
  border:"none",
  background:"rgba(113, 82, 243, 1)",
  color:"#fff",
  cursor:"pointer",
  fontSize:"16px",
},
titleContainer:{
  borderBottom:"1px solid rgba(162, 161, 168, 0.1)",
  paddingBottom:"16px",
  marginBottom:"20px"
},

title:{
  fontSize:"20px",
  fontWeight:600,
},
checkbox:{
  width:"20px",
  height:"20px",
  accentColor:"rgba(113, 82, 243, 1)",
  cursor:"pointer",
  borderRadius:"4px"
},
searchBox:{
  display:"flex",
  alignItems:"center",
  border:"1px solid rgba(162, 161, 168, 0.1)",
  borderRadius:"10px",
  padding:"13px 16px",
  marginBottom:"20px"
},

searchIcon:{
  width:"20px",
  height:"20px",
  marginRight:"10px",
  opacity:0.6
},

searchInput:{
  border:"none",
  outline:"none",
  width:"100%",
  fontSize:"16px",
  background:"transparent"
},



};
