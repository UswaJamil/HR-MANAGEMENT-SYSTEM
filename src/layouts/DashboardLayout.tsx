import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showGreetingIcon?: boolean;
}

function DashboardLayout({
  children,
  title,
  subtitle,
  showGreetingIcon = false,
}: DashboardLayoutProps) {
  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div style={styles.main}>

        {/* TOPBAR (NOW WORKS CORRECTLY) */}
        <Topbar
          title={title}
          subtitle={subtitle}
          showGreetingIcon={showGreetingIcon}
        />

        {/* PAGE CONTENT */}
        {children}

      </div>

    </div>
  );
}

export default DashboardLayout;


/* STYLES */

const styles = {

container:{
  display:"flex",
  minHeight:"100vh",
  background:"#ffffff",
},

main:{
  flex:1,
  // padding:"20px 30px",
  display:"flex",
  flexDirection:"column" as const,
},

};
