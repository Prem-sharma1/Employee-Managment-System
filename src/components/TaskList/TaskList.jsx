import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";
import NewTask from "./NewTask";

const TaskList = ({ data }) => {
  return (
    <>
      <div
        id="tasklist"
        className="w-full gap-5 flex flex-nowrap items-center justify-start py-5 h-[55%] overflow-x-auto mt-10"
      >
        {data.tasks.map((e, idx) => {
          if (e.active) {
            return <AcceptTask key={idx} data={e} />;
          }
          if (e.newTask) {
            return <NewTask key={idx} data={e} />;
          }
          if (e.completed) {
            return <CompleteTask key={idx} data={e} />;
          }
          if (e.failed) {
            return <FailedTask key={idx} data={e} />;
          }
        })}
      </div>
    </>
  );
};
export default TaskList;
