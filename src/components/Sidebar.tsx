import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";

import dashboardIcon from "../assets/sidebar/dashboard.png";
import dashboardActiveIcon from "../assets/sidebar/dashboard-active.png";

import employeesIcon from "../assets/sidebar/employees.png";
import employeesActiveIcon from "../assets/sidebar/employees-active.png";

import departmentsIcon from "../assets/sidebar/departments.png";
import departmentsActiveIcon from "../assets/sidebar/departments-active.png";

import attendanceIcon from "../assets/sidebar/attendance.png";
import attendanceActiveIcon from "../assets/sidebar/attendance-active.png";

import payrollIcon from "../assets/sidebar/payroll.png";
import payrollActiveIcon from "../assets/sidebar/payroll-active.png";

import jobsIcon from "../assets/sidebar/jobs.png";
import jobsActiveIcon from "../assets/sidebar/jobs-active.png";

import candidatesIcon from "../assets/sidebar/candidates.png";
import candidatesActiveIcon from "../assets/sidebar/candidates-active.png";

import leavesIcon from "../assets/sidebar/leaves.png";
import leavesActiveIcon from "../assets/sidebar/leaves-active.png";

import holidaysIcon from "../assets/sidebar/holidayes.png";
import holidaysActiveIcon from "../assets/sidebar/departments.png";

import settingsIcon from "../assets/sidebar/settings.png";
import settingsActiveIcon from "../assets/sidebar/settings-active.png";


function Sidebar() {
  return (
    <aside style={styles.sidebar}>

      {/* LOGO */}
      <div>
        <img src={logo} alt="HRMS" style={styles.logoImg} />
      </div>

      {/* MENU */}
      <nav style={styles.menu}>

        <MenuItem
          to="/dashboard"
          icon={dashboardIcon}
          activeIcon={dashboardActiveIcon}
          label="Dashboard"
        />

        <MenuItem
          to="/employees"
          icon={employeesIcon}
          activeIcon={employeesActiveIcon}
          label="All Employees"
        />

        <MenuItem
          to="/departments"
          icon={departmentsIcon}
          activeIcon={departmentsActiveIcon}
          label="All Departments"
        />

        <MenuItem
          to="/attendance"
          icon={attendanceIcon}
          activeIcon={attendanceActiveIcon}
          label="Attendance"
        />

        <MenuItem
          to="/payroll"
          icon={payrollIcon}
          activeIcon={payrollActiveIcon}
          label="Payroll"
        />

        <MenuItem
          to="/jobs"
          icon={jobsIcon}
          activeIcon={jobsActiveIcon}
          label="Jobs"
        />

        <MenuItem
          to="/candidates"
          icon={candidatesIcon}
          activeIcon={candidatesActiveIcon}
          label="Candidates"
        />

        <MenuItem
          to="/leaves"
          icon={leavesIcon}
          activeIcon={leavesActiveIcon}
          label="Leaves"
        />

        <MenuItem
          to="/holidays"
          icon={holidaysIcon}
          activeIcon={holidaysActiveIcon}
          label="Holidays"
        />

        <MenuItem
          to="/settings"
          icon={settingsIcon}
          activeIcon={settingsActiveIcon}
          label="Settings"
        />

      </nav>

    </aside>
  );
}


/* ================= MENU ITEM ================= */

function MenuItem({
  to,
  icon,
  activeIcon,
  label,
}: {
  to: string;
  icon: string;
  activeIcon: string;
  label: string;
}) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...styles.menuItem,
        ...(isActive ? styles.activeItem : {}),
      })}
    >
      {({ isActive }) => (
        <>
          <img
            src={isActive ? activeIcon : icon}
            alt={label}
            style={styles.menuIcon}
          />
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );
}


/* ================= STYLES ================= */

const styles = {
  sidebar: {
    width: "280px",
    margin: "20px",
    backgroundColor: "rgba(162, 161, 168, 0.05)",
    padding: "30px",
    display: "flex",
    flexDirection: "column" as const,
    borderRadius: "20px",
  },

  logoImg: {
    width: "123.06px",
    height: "50px",
    marginBottom: "30px",
  },

  menu: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "13px",
    fontSize: "16px",
    color: "rgba(22, 21, 28, 1)",
    cursor: "pointer",
    borderRadius: "10px",
    textDecoration: "none",
  },

  activeItem: {
    backgroundColor: "#f1edff",
    color: "#6c5ce7",
    fontWeight: 500,
  },

  menuIcon: {
    width: "24px",
    height: "24px",
  },
};

export default Sidebar;
