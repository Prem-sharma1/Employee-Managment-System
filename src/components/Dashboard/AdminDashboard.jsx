import AllTask from "../Others/AllTask";
import Headers from "../Others/Headers";
import CreateTask from "../Others/createTask";
const AdminDashboard = (props) => {
  return (
    <>
      <div className=" h-screen w-full p-7">
        <Headers changeUser={props.changeUser} />
        <CreateTask />
        <AllTask />
      </div>
    </>
  );
};
export default AdminDashboard;
