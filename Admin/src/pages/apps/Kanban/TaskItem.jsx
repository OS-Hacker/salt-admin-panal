import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";

// components
import {
  CustomDatepicker,
  FormInput,
  PageBreadcrumb,
} from "../../../components";
import { ModalLayout } from "../../../components/HeadlessUI";

// dummy data
import { assignees, tasks } from "./data";
import TaskItem from "./TaskItem";

const KanbanApp = () => {
  const [state, setState] = useState({
    newTasks: tasks.filter((t) => t.status === "New"),
    unassignedTasks: tasks.filter((t) => t.status === "Unassigned"),
    todoTasks: tasks.filter((t) => t.status === "Todo"),
    inprogressTasks: tasks.filter((t) => t.status === "Inprogress"),
    reviewTasks: tasks.filter((t) => t.status === "Review"),
    doneTasks: tasks.filter((t) => t.status === "Done"),
  });

  const [totalTasks, setTotalTasks] = useState(tasks.length);
  const [newTaskModal, setNewTaskModal] = useState(false);
  const [newTaskDetails, setNewTaskDetails] = useState(null);

  const schemaResolver = yupResolver(
    yup.object().shape({
      title: yup.string().required(),
      category: yup.string().required(),
      comments: yup.number().required(),
      attachments: yup.number().required(),
      priority: yup.string().required(),
      assignTo: yup.string().required(),
    }),
  );

  const {
    handleSubmit,
    register,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: schemaResolver });

  const toggleNewTaskModal = () => {
    setNewTaskModal((prev) => !prev);
  };

  const newTask = (status, queue) => {
    setNewTaskDetails({
      dueDate: new Date(),
      status,
      queue,
    });
    setNewTaskModal(true);
  };

  const handleDateChange = (date) => {
    if (newTaskDetails) {
      setNewTaskDetails({ ...newTaskDetails, dueDate: date });
    }
  };

  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  const move = (source, destination, droppableSource, droppableDestination) => {
    const sourceClone = Array.from(source);
    const destClone = Array.from(destination);

    const [removed] = sourceClone.splice(droppableSource.index, 1);
    destClone.splice(droppableDestination.index, 0, removed);

    const result = {};
    result[droppableSource.droppableId] = sourceClone;
    result[droppableDestination.droppableId] = destClone;

    return result;
  };

  const getList = (id) => state[id];

  const onDragEnd = (result) => {
    const { source, destination } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId) {
      const items = reorder(
        getList(source.droppableId),
        source.index,
        destination.index,
      );

      setState({
        ...state,
        [source.droppableId]: items,
      });
    } else {
      const resultData = move(
        getList(source.droppableId),
        getList(destination.droppableId),
        source,
        destination,
      );

      setState({
        ...state,
        ...resultData,
      });
    }
  };

  const handleNewTask = (values) => {
    const formData = {
      title: values.title,
      category: values.category,
      comments: values.comments,
      attachments: values.attachments,
      variant: values.priority,
      userAvatar: JSON.parse(values.assignTo).image,
    };

    const newTaskItem = {
      ...newTaskDetails,
      ...formData,
      id: totalTasks + 1,
      dueDate: newTaskDetails.dueDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    };

    const modifiedState = { ...state };

    const tasksList = [...getList(newTaskDetails.queue), newTaskItem];
    modifiedState[newTaskDetails.queue] = tasksList;

    setState(modifiedState);
    setNewTaskModal(false);
    setTotalTasks(totalTasks + 1);
    reset();
  };

  return (
    <>
      <PageBreadcrumb
        title="Kanban"
        name="Kanban"
        breadCrumbItems={["Konrix", "Apps", "Kanban"]}
      >
        <button
          className="btn btn-sm bg-primary text-white"
          onClick={() => {
            toggleNewTaskModal();
            newTask("New", "newTasks");
          }}
        >
          Add Task
        </button>
      </PageBreadcrumb>

      <div className="grid h-full w-full">
        <div className="flex overflow-x-auto gap-6 pb-4">
          <DragDropContext onDragEnd={onDragEnd}>
            {[
              "newTasks",
              "unassignedTasks",
              "todoTasks",
              "inprogressTasks",
              "reviewTasks",
              "doneTasks",
            ].map((col) => (
              <Droppable droppableId={col} key={col}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    className="flex flex-col w-72 border rounded-md overflow-hidden"
                  >
                    <div className="p-4 font-semibold uppercase">
                      {col} ({state[col].length})
                    </div>

                    <div className="p-4 flex flex-col gap-4 h-[calc(100vh-300px)] overflow-auto">
                      {state[col].map((item, idx) => (
                        <Draggable
                          key={item.id}
                          draggableId={String(item.id)}
                          index={idx}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="card p-4"
                            >
                              <TaskItem task={item} />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            ))}
          </DragDropContext>
        </div>
      </div>

      {newTaskModal && (
        <ModalLayout
          showModal={newTaskModal}
          toggleModal={toggleNewTaskModal}
          panelClassName="min-w-[800px] card"
        >
          <div className="p-4">
            <h3>Create New Task</h3>

            <form onSubmit={handleSubmit(handleNewTask)}>
              <FormInput
                name="title"
                label="Title"
                type="text"
                register={register}
                errors={errors}
                control={control}
              />

              <button type="submit" className="btn bg-primary text-white mt-4">
                Create
              </button>
            </form>
          </div>
        </ModalLayout>
      )}
    </>
  );
};

export default KanbanApp;
