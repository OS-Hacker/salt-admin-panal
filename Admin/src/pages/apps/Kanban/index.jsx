import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  DragDropContext,
  Draggable,
  Droppable,
} from "react-beautiful-dnd";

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

  /*
   * Form validation schema
   */
  const schemaResolver = yupResolver(
    yup.object().shape({
      title: yup.string().required(),
      category: yup.string().required(),
      comments: yup.number().required(),
      attachments: yup.number().required(),
      priority: yup.string().required(),
      assignTo: yup.string().required(),
    })
  );

  /*
   * Form methods
   */
  const methods = useForm({ resolver: schemaResolver });

  const {
    handleSubmit,
    register,
    control,
    reset,
    formState: { errors },
  } = methods;

  /**
   * Toggles the new task modal
   */
  function toggleNewTaskModal() {
    setNewTaskModal((prevState) => !prevState);
  }

  /**
   * Creates new empty task with given status
   */
  const newTask = (status, queue) => {
    setNewTaskDetails({
      dueDate: new Date(),
      status,
      queue,
    });

    setNewTaskModal(true);
  };

  /**
   * When date changes
   */
  const handleDateChange = (date) => {
    if (newTaskDetails) {
      setNewTaskDetails({
        ...newTaskDetails,
        dueDate: date,
      });
    }
  };

  /**
   * Reorder task list
   */
  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);

    const [removed] = result.splice(startIndex, 1);

    result.splice(endIndex, 0, removed);

    return result;
  };

  /**
   * Move item between lists
   */
  const move = (
    source,
    destination,
    droppableSource,
    droppableDestination
  ) => {
    const sourceClone = Array.from(source);
    const destClone = Array.from(destination);

    const [removed] = sourceClone.splice(droppableSource.index, 1);

    destClone.splice(droppableDestination.index, 0, removed);

    const result = {};

    result[droppableSource.droppableId] = sourceClone;
    result[droppableDestination.droppableId] = destClone;

    return result;
  };

  /**
   * Get list by id
   */
  const getList = (id) => {
    const modifiedState = { ...state };

    return modifiedState[id];
  };

  /**
   * Drag end event
   */
  const onDragEnd = (result) => {
    const { source, destination } = result;

    // dropped outside list
    if (!destination) return;

    // same list reorder
    if (source.droppableId === destination.droppableId) {
      const items = reorder(
        getList(source.droppableId),
        source.index,
        destination.index
      );

      const localState = { ...state };

      localState[source.droppableId] = items;

      setState(localState);
    } else {
      // move between lists
      const resultData = move(
        getList(source.droppableId),
        getList(destination.droppableId),
        source,
        destination
      );

      const localState = {
        ...state,
        ...resultData,
      };

      setState(localState);
    }
  };

  /**
   * Create new task
   */
  const handleNewTask = (values) => {
    const formData = {
      title: values.title,
      category: values.category,
      comments: values.comments,
      attachments: values.attachments,
      variant: values.priority,
      userAvatar: JSON.parse(values.assignTo).image,
    };

    const task = {
      ...newTaskDetails,
      ...formData,
      id: totalTasks + 1,
      dueDate: newTaskDetails?.dueDate?.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    };

    const modifiedState = { ...state };

    const updatedTasks = [
      ...getList(newTaskDetails.queue),
      task,
    ];

    modifiedState[newTaskDetails.queue] = updatedTasks;

    setState(modifiedState);

    setNewTaskModal(false);

    setTotalTasks(totalTasks + 1);

    reset();
  };

  const columns = [
    {
      id: "newTasks",
      title: "New",
      items: state.newTasks,
    },
    {
      id: "unassignedTasks",
      title: "Unassigned",
      items: state.unassignedTasks,
    },
    {
      id: "todoTasks",
      title: "Todo",
      items: state.todoTasks,
    },
    {
      id: "inprogressTasks",
      title: "In Progress",
      items: state.inprogressTasks,
    },
    {
      id: "reviewTasks",
      title: "Review",
      items: state.reviewTasks,
    },
    {
      id: "doneTasks",
      title: "Done",
      items: state.doneTasks,
    },
  ];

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
          type="button"
        >
          Add Task
        </button>
      </PageBreadcrumb>

      <div className="grid h-full w-full">
        <div className="overflow-hidden text-gray-700 dark:text-slate-400">
          <div className="flex overflow-x-auto custom-scroll gap-6 pb-4">
            <DragDropContext onDragEnd={onDragEnd}>
              {columns.map((column) => (
                <Droppable droppableId={column.id} key={column.id}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="flex flex-col flex-shrink-0 w-72 border rounded-md overflow-hidden border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-center flex-shrink-0 h-10 p-4 bg-white dark:bg-slate-800">
                        <span className="block text-sm font-semibold uppercase">
                          {column.title} ({column.items.length})
                        </span>
                      </div>

                      <div className="flex flex-col gap-4 overflow-auto p-4 h-[calc(100vh-300px)] kanban-board custom-scroll">
                        {column.items.map((item, idx) => (
                          <Draggable
                            draggableId={item.id.toString()}
                            index={idx}
                            key={item.id}
                          >
                            {(provided) => (
                              <div
                                className="card p-4 cursor-pointer"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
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
      </div>

      <ModalLayout
        showModal={newTaskModal}
        toggleModal={toggleNewTaskModal}
        panelClassName="min-w-[800px] card !overflow-visible"
      >
        <div className="flex justify-between items-center py-3 px-6 border-b dark:border-gray-700">
          <h3 className="font-medium text-gray-600 dark:text-white text-base">
            Create New Task
          </h3>

          <button
            className="inline-flex flex-shrink-0 justify-center items-center h-8 w-8 dark:text-gray-200"
            type="button"
            onClick={toggleNewTaskModal}
          >
            <i className="mgc_close_line text-lg"></i>
          </button>
        </div>

        <div className="py-3 px-6 overflow-y-auto">
          <form onSubmit={handleSubmit(handleNewTask)}>
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
              <FormInput
                name="title"
                label="Title"
                placeholder="Enter Title"
                type="text"
                containerClass="space-y-1.5 mb-6 w-full"
                labelClassName="font-semibold text-gray-500"
                className="form-input"
                register={register}
                errors={errors}
                control={control}
              />

              <FormInput
                name="category"
                label="Categories"
                type="select"
                containerClass="space-y-1.5 mb-6 w-full"
                labelClassName="font-semibold text-gray-500"
                className="form-select"
                register={register}
                errors={errors}
                control={control}
              >
                <option>Design</option>
                <option>Web</option>
                <option>Backend</option>
                <option>Product</option>
                <option>Checking</option>
                <option>Shopify</option>
                <option>Wordpress</option>
                <option>App</option>
                <option>Testing</option>
                <option>Q&A</option>
              </FormInput>
            </div>

            <div className="grid sm:grid-cols-3 grid-cols-1 gap-6">
              <FormInput
                name="comments"
                label="Comments"
                placeholder="0"
                type="number"
                containerClass="space-y-1.5 mb-6 w-full"
                labelClassName="font-semibold text-gray-500"
                className="form-input"
                register={register}
                errors={errors}
                control={control}
              />

              <FormInput
                name="attachments"
                label="Attachments"
                placeholder="0"
                type="number"
                containerClass="space-y-1.5 mb-6 w-full"
                labelClassName="font-semibold text-gray-500"
                className="form-input"
                register={register}
                errors={errors}
                control={control}
              />

              <FormInput
                name="priority"
                label="Priority"
                type="select"
                containerClass="space-y-1.5 mb-6 w-full"
                labelClassName="font-semibold text-gray-500"
                className="form-select"
                register={register}
                errors={errors}
                control={control}
              >
                <option value="text-success bg-success/25">
                  Low
                </option>

                <option value="text-amber-500 bg-amber-500/25">
                  Medium
                </option>

                <option value="text-danger bg-danger/25">
                  High
                </option>
              </FormInput>
            </div>

            <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
              <FormInput
                name="assignTo"
                label="Assign To"
                type="select"
                containerClass="space-y-1.5 mb-6 w-full"
                labelClassName="font-semibold text-gray-500"
                className="form-select"
                register={register}
                errors={errors}
                control={control}
              >
                {assignees.map((assignee, idx) => (
                  <option
                    key={idx}
                    value={JSON.stringify(assignee)}
                  >
                    {assignee.title}
                  </option>
                ))}
              </FormInput>

              <div className="space-y-1.5 mb-6 w-full">
                <label className="form-label block">
                  Due Date
                </label>

                <CustomDatepicker
                  hideAddon
                  dateFormat="yyyy-MM-dd"
                  value={newTaskDetails?.dueDate}
                  inputClass="form-input"
                  onChange={(date) => handleDateChange(date)}
                />
              </div>
            </div>

            <div className="flex justify-end items-center gap-2 p-2 border-t dark:border-slate-700">
              <button
                className="btn bg-light text-gray-800 transition-all"
                onClick={toggleNewTaskModal}
                type="button"
              >
                Close
              </button>

              <button
                type="submit"
                className="btn bg-primary text-white"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </ModalLayout>
    </>
  );
};

export default KanbanApp;