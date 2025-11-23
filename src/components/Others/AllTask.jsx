import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);
  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5">
      <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
        <h2 className="w-1/5 font-medium text-lg bg-red-600 ">Employee Name</h2>
        <h3 className="w-1/5 font-medium text-lg bg-red-600 ">New Task</h3>
        <h5 className="w-1/5 font-medium text-lg bg-red-600 ">Active Task</h5>
        <h5 className="w-1/5 font-medium text-lg bg-red-600 ">Completed</h5>
        <h5 className="w-1/5 font-medium text-lg bg-red-600 ">Failed</h5>
      </div>
      <div className="h-[80%] overflow-auto">
        {userData.map(function (e, idx) {
          return (
            <div
              key={idx}
              className=" border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
            >
              <h2 className="w-1/5 font-medium text-lg ">{e.firstName}</h2>
              <h3 className="w-1/5 font-medium text-lg text-blue-500 ">
                {e.taskCount.active}
              </h3>
              <h5 className="w-1/5 font-medium text-lg text-yellow-600">
                {e.taskCount.newTask}
              </h5>
              <h5 className="w-1/5 font-medium text-lg text-white">
                {e.taskCount.completed}
              </h5>
              <h5 className="w-1/5 font-medium text-lg text-red-600 ">
                {e.taskCount.failed}
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default AllTask;
