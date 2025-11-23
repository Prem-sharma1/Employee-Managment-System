import Headers from "../Others/Headers";
import TaskListNumber from "../Others/TaskListNumber";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = (props) => {
  return (
    <>
      <div className="p-10 bg-[#1C1C1C] h-screen">
        <Headers changeUser={props.changeUser} data={props.data} />
        <TaskListNumber data={props.data} />
        <TaskList data={props.data} />
      </div>
    </>
  );
};
export default EmployeeDashboard;
