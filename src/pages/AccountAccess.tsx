import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

/* icons */
import personalInactive from "../assets/employees/personal.png";
import professionalInactive from "../assets/employees/professional.png";
import documentsInactive from "../assets/employees/documents.png";
import accountActive from "../assets/employees/account-active.png";

function AccountAccess() {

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
            icon={accountActive}
            label="Account Access"
            active
          />

        </div>


        {/* Form */}
        <div style={styles.form}>

          <div style={styles.row}>
            <input
              placeholder="Enter Email Address"
              style={styles.input}
            />

            <input
              placeholder="Enter Slack ID"
              style={styles.input}
            />
          </div>


          <div style={styles.row}>
            <input
              placeholder="Enter Skype ID"
              style={styles.input}
            />

            <input
              placeholder="Enter Github ID"
              style={styles.input}
            />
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
            style={styles.add}
            onClick={() => alert("Employee Added Successfully")}
          >
            Add
          </button>

        </div>


      </div>

    </DashboardLayout>

  );
}

export default AccountAccess;



/* Tab Component */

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

      <img src={icon} style={styles.tabIcon} />

      {label}

    </div>

  );

}



/* ================= STYLES ================= */

const styles = {

card: {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  border: "1px solid rgba(162,161,168,0.2)",
  width: "1080px"
},

tabs: {
  display: "flex",
  gap: "20px",
  borderBottom: "1px solid rgba(162,161,168,0.2)",
  marginBottom: "30px"
},

tab: {
  display: "flex",
  gap: "10px",
  alignItems: "center",
  paddingBottom: "10px",
  fontSize: "16px",
  cursor: "pointer",
  color: "#16151C"
},

activeTab: {
  color: "#7152F3",
  borderBottom: "3px solid #7152F3"
},

tabIcon: {
  width: "24px",
  height: "24px"
},

form: {
  display: "flex",
  flexDirection: "column",
  gap: "20px"
},

row: {
  display: "flex",
  gap: "20px"
},

input: {
  width: "100%",
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid rgba(162,161,168,0.2)",
  fontSize: "16px"
},

buttons: {
  display: "flex",
  justifyContent: "flex-end",
  gap: "20px",
  marginTop: "30px"
},

cancel: {
  padding: "13px 24px",
  borderRadius: "10px",
  border: "1px solid rgba(162,161,168,0.2)",
  background: "#fff",
  fontSize: "16px",
  cursor: "pointer"
},

add: {
  padding: "13px 30px",
  borderRadius: "10px",
  background: "#7152F3",
  color: "#fff",
  border: "none",
  fontSize: "16px",
  cursor: "pointer"
}

};
