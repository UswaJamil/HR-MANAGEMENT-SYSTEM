import searchIcon from "../assets/search.png";
import notificationIcon from "../assets/notification.png";
import userImage from "../assets/user.png";
import arrowDown from "../assets/arrow-down.png";

interface TopbarProps {
  title: string;
  subtitle?: string;
  showGreetingIcon?: boolean;
}

function Topbar({
  title,
  subtitle,
  showGreetingIcon = false,
}: TopbarProps) {
  return (
    <header style={styles.container}>
      
      {/* LEFT SECTION */}
      <div>
        <h3 style={styles.title}>
          {title}
          {showGreetingIcon && (
            <span style={styles.hand}> 👋</span>
          )}
        </h3>

        {subtitle && (
          <p style={styles.subtitle}>{subtitle}</p>
        )}
      </div>


      {/* SEARCH */}
      <div style={styles.searchBox}>
        <img src={searchIcon} style={styles.searchIcon} />
        <input
          placeholder="Search"
          style={styles.searchInput}
        />
      </div>


      {/* RIGHT SIDE */}
      <div style={styles.right}>

        {/* Notification */}
        <div style={styles.iconBox}>
          <img src={notificationIcon} style={styles.notification} />
        </div>

        {/* Profile */}
        <div style={styles.profile}>
          <img src={userImage} style={styles.avatar} />

          <div>
            <p style={styles.name}>Robert Allen</p>
            <p style={styles.role}>HR Manager</p>
          </div>

          <img src={arrowDown} style={styles.arrow} />
        </div>

      </div>

    </header>
  );
}

export default Topbar;



/* STYLES */

const styles = {

container:{
  background:"#fff",
  display:"flex",
  alignItems:"center",
  justifyContent:"space-between",
  marginTop:"20px",
  marginBottom:"30px",
  width:"1140px",
},

title:{
  fontSize:"20px",
  fontWeight:600,
},

hand:{
  fontSize:"20px",
},

subtitle:{
  fontSize:"14px",
  color:"#A2A1A8",
},


searchBox:{
  display:"flex",
  alignItems:"center",
  border:"1px solid rgba(162,161,168,0.2)",
  borderRadius:"10px",
  padding:"10px 14px",
  width:"260px",
},

searchIcon:{
  width:"18px",
  marginRight:"8px",
},

searchInput:{
  border:"none",
  outline:"none",
  width:"100%",
},


right:{
  display:"flex",
  alignItems:"center",
  gap:"20px",
},

iconBox:{
  width:"45px",
  height:"45px",
  borderRadius:"10px",
  background:"#F5F6FA",
  display:"flex",
  alignItems:"center",
  justifyContent:"center",
},

notification:{
  width:"20px",
},

profile:{
  display:"flex",
  alignItems:"center",
  gap:"10px",
  border:"1px solid rgba(162,161,168,0.2)",
  borderRadius:"10px",
  padding:"5px 10px",
},

avatar:{
  width:"35px",
  borderRadius:"8px",
},

name:{
  fontSize:"14px",
  fontWeight:500,
},

role:{
  fontSize:"12px",
  color:"#A2A1A8",
},

arrow:{
  width:"16px",
},

};
