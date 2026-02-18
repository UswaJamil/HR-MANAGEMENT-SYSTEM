import DashboardLayout from "../layouts/DashboardLayout";
import EmployeesTable from "../components/EmployeesTable";

function Employees() {

  return (

    <DashboardLayout
      title="All Employees"
      subtitle="All Employee Information"
      showGreetingIcon={false}
    >

      <EmployeesTable />

    </DashboardLayout>

  );

}

export default Employees;
