import DashboardLayout from "../layouts/DashboardLayout";


import KpiCard from "../components/KpiCard";
import AttendanceOverview from "../components/AttendanceOverview";
import AttendanceTable from "../components/AttendanceTable";
import SchedulePanel from "../components/SchedulePanel";

import employeeIcon from "../assets/kpi/employees.png";
import applicantIcon from "../assets/kpi/applicants.png";
import attendanceIcon from "../assets/kpi/attendance.png";
import projectsIcon from "../assets/kpi/projects.png";

import arrowUp from "../assets/kpi/arrow-up.png";
import arrowDown from "../assets/kpi/arrow-down.png";

function Dashboard() {
  return (
   <DashboardLayout
  title="Hello Robert"
  subtitle="Good Morning"
  showGreetingIcon={true}
>

     

      {/* ===== KPI + CHART + SCHEDULE (SAME HEIGHT GROUP) ===== */}
      <div style={styles.topSection}>
        
        {/* LEFT SIDE */}
        <div style={styles.left}>

          {/* KPI GRID */}
          <div style={styles.kpiGrid}>
            <KpiCard
              icon={employeeIcon}
              title="Total Employee"
              value={560}
              percentage="12%"
              isPositive
              arrowIcon={arrowUp}
              updateText="Update: July 16, 2023"
            />

            <KpiCard
              icon={applicantIcon}
              title="Total Applicant"
              value={1050}
              percentage="5%"
              isPositive
              arrowIcon={arrowUp}
              updateText="Update: July 14, 2023"
            />

            <KpiCard
              icon={attendanceIcon}
              title="Today Attendance"
              value={470}
              percentage="8%"
              isPositive={false}
              arrowIcon={arrowDown}
              updateText="Update: July 14, 2023"
            />

            <KpiCard
              icon={projectsIcon}
              title="Total Projects"
              value={250}
              percentage="12%"
              isPositive
              arrowIcon={arrowUp}
              updateText="Update: July 10, 2023"
            />
          </div>

          {/* CHART */}
          <AttendanceOverview />

        </div>

        {/* RIGHT SIDE */}
        <SchedulePanel />

      </div>

      {/* ===== TABLE BELOW (FULL WIDTH) ===== */}
      <AttendanceTable />

    </DashboardLayout>
  );
}

export default Dashboard;



/* ================= STYLES ================= */

const styles = {

topSection: {
  display: "flex",
  gap: "24px",
  alignItems: "stretch",
  marginBottom: "20px",
  width: "1080px",
},

left: {
  flex: 1,
  display: "flex",
  flexDirection: "column" as const,
  gap: "20px",
  width: "646px",
},

kpiGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "20px",
  width: "646px",
},

};
