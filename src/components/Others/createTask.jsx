import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignto, setAssignTo] = useState("");
  const [category, setTaskCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    // validation
    if (!taskTitle || !taskDesc || !taskDate || !assignto || !category) {
      alert("Please fill all fields!");
      return;
    }

    const empExists = userData.some((emp) => emp.firstName === assignto);
    if (!empExists) {
      alert("Employee not found!");
      return;
    }

    const newTask = {
      taskTitle,
      taskDesc,
      taskDate,
      category,
      assignto,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    // create a new copy before updating
    const updatedData = userData.map((emp) => {
      if (emp.firstName === assignto) {
        const updatedTasks = [...emp.tasks, newTask];
        return {
          ...emp,
          tasks: updatedTasks,
          taskCount: {
            ...emp.taskCount,
            newTask: emp.taskCount.newTask + 1,
          },
        };
      }
      return emp;
    });

    setUserData(updatedData);
    console.log(updatedData);

    // reset form
    setTaskTitle("");
    setTaskDesc("");
    setTaskDate("");
    setAssignTo("");
    setTaskCategory("");
  };

  return (
    <div className="p-5 bg-[#1c1c1c] mt-5 rounded">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap items-start w-full justify-between"
      >
        <div className="w-1/2">
          {/* Task Title */}
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Make a UI design..."
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400"
            />
          </div>

          {/* Date */}
          <div className="mt-3">
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400"
            />
          </div>

          {/* Assign To */}
          <div className="mt-3">
            <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
            <select
              value={assignto}
              onChange={(e) => setAssignTo(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400"
            >
              <option value="">Select Employee</option>
              {userData.map((emp, index) => (
                <option key={index} value={emp.firstName}>
                  {emp.firstName}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div className="mt-3">
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input
              type="text"
              value={category}
              onChange={(e) => setTaskCategory(e.target.value)}
              placeholder="Category..."
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400"
            />
          </div>
        </div>

        {/* Description */}
        <div className="w-1/2">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea
            rows="10"
            cols="30"
            placeholder="Start from here..."
            value={taskDesc}
            onChange={(e) => setTaskDesc(e.target.value)}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400"
          />
          <button
            type="submit"
            className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
