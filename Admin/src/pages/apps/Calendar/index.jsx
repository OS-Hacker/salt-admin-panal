import { useEffect, useState } from "react";
import "@fullcalendar/react";
import { Draggable } from "@fullcalendar/interaction/index.js";

// components
import Calendar from "./Calendar";
import AddEditEvent from "./AddEditEvent";
import { PageBreadcrumb } from "../../../components";

// dummy data
import { defaultEvents } from "./data";

const SidePanel = () => {
  const externalEvents = [
    { id: 1, variant: "success", title: "New Theme Release" },
    { id: 2, variant: "info", title: "My Event" },
    { id: 3, variant: "warning", title: "Meet manager" },
    { id: 4, variant: "danger", title: "Create New theme" },
  ];

  return (
    <>
      <div id="external-events" className="flex flex-col gap-1">
        <p className="text-sm text-slate-700 dark:text-slate-400 mb-4">
          Drag and drop your event or click in the calendar
        </p>

        {externalEvents.map((eve, idx) => (
          <button
            key={idx}
            className={`external-event bg-${eve.variant} px-3 py-2 rounded text-white text-base text-start w-full mb-2`}
            title={eve.title}
            data-class={`bg-${eve.variant}`}
          >
            <i className="mgc_round_fill me-3 vertical-middle"></i>
            {eve.title}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <h5 className="text-center mb-2">How It Works ?</h5>
        <ul className="ps-3">
          <li className="text-sm text-slate-700 dark:text-slate-400 mb-3">
            It has survived not only five centuries...
          </li>
          <li className="text-sm text-slate-700 dark:text-slate-400 mb-3">
            Richard McClintock, a Latin professor...
          </li>
          <li className="text-sm text-slate-700 dark:text-slate-400 mb-3">
            It has survived not only five centuries...
          </li>
        </ul>
      </div>
    </>
  );
};

const CalendarApp = () => {
  const [show, setShow] = useState(false);
  const [isEditable, setIsEditable] = useState(false);

  const [events, setEvents] = useState([...defaultEvents]);
  const [eventData, setEventData] = useState({});
  const [dateInfo, setDateInfo] = useState({});

  const onCloseModal = () => {
    setShow(false);
    setEventData({});
    setDateInfo({});
  };

  const onOpenModal = () => setShow(true);

  useEffect(() => {
    const draggableEl = document.getElementById("external-events");

    new Draggable(draggableEl, {
      itemSelector: ".external-event",
    });
  }, []);

  const onDateClick = (arg) => {
    setDateInfo(arg);
    setIsEditable(false);
    onOpenModal();
  };

  const onEventClick = (arg) => {
    const event = {
      id: String(arg.event.id),
      title: arg.event.title,
      className: arg.event.classNames[0],
    };

    setEventData(event);
    setIsEditable(true);
    onOpenModal();
  };

  const onDrop = (arg) => {
    const title = arg.draggedEl.title;

    if (title) {
      const newEvent = {
        id: String(events.length + 1),
        title,
        start: arg.dateStr || new Date(),
        className: arg.draggedEl.getAttribute("data-class"),
      };

      setEvents([...events, newEvent]);
    }
  };

  const onAddEvent = (data) => {
    const newEvent = {
      id: String(events.length + 1),
      title: data.title,
      start: dateInfo?.date || new Date(),
      className: data.className,
    };

    setEvents([...events, newEvent]);
    onCloseModal();
  };

  const onUpdateEvent = (data) => {
    const updated = [...events];
    const idx = updated.findIndex((e) => e.id === eventData.id);

    updated[idx].title = data.title;
    updated[idx].className = data.className;

    setEvents(updated);
    setIsEditable(false);
    onCloseModal();
  };

  const onRemoveEvent = () => {
    const updated = [...events];
    const idx = updated.findIndex((e) => e.id === eventData.id);

    updated.splice(idx, 1);

    setEvents(updated);
    onCloseModal();
  };

  const onEventDrop = (arg) => {
    const updated = [...events];
    const idx = updated.findIndex((e) => e.id === arg.event.id);

    updated[idx].title = arg.event.title;
    updated[idx].className = arg.event.classNames;
    updated[idx].start = arg.event.start;
    updated[idx].end = arg.event.end;

    setEvents(updated);
    setIsEditable(false);
  };

  const createNewEvent = () => {
    setIsEditable(false);
    onOpenModal();
  };

  return (
    <>
      <PageBreadcrumb
        title="Calendar"
        name="Calendar"
        breadCrumbItems={["Konrix", "Apps", "Calendar"]}
      />

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="p-6">
            <button
              className="px-3 py-2 rounded bg-primary text-white text-base w-full mb-4"
              onClick={createNewEvent}
            >
              <i className="mgc_add_line" />
              &nbsp;Create New Event
            </button>

            <SidePanel />
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="card">
            <div className="p-6">
              <Calendar
                onDateClick={onDateClick}
                onEventClick={onEventClick}
                onDrop={onDrop}
                onEventDrop={onEventDrop}
                events={events}
              />
            </div>
          </div>
        </div>
      </div>

      {show && (
        <AddEditEvent
          isOpen={show}
          onClose={onCloseModal}
          isEditable={isEditable}
          eventData={eventData}
          onUpdateEvent={onUpdateEvent}
          onRemoveEvent={onRemoveEvent}
          onAddEvent={onAddEvent}
        />
      )}
    </>
  );
};

export default CalendarApp;
