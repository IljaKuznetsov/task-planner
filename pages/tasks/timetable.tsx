import HeaderContent from "@/components/assemblies/HeaderContent";
import PageTemplate from "@/components/PageTemplate";
import Scheduler from 'devextreme-react/scheduler';
import {TaskResponse} from "@/libs/task/api/response/TaskResponse";
import {TaskClient} from "@/libs/task/api/client/TaskClient";
import {TaskType} from "@prisma/client";
import moment from "moment/moment";
import {TaskStatus} from "@/libs/task/TaskStatus";
import DevExpress from "devextreme";
import AppointmentAddedEvent = DevExpress.ui.dxScheduler.AppointmentAddedEvent;
import {AppointmentDeletedEvent, AppointmentUpdatedEvent} from "devextreme/ui/scheduler";
import {useEffect, useState} from "react";

const MOMENT_FORMAT = "YYYY-MM-DD HH:mm:00"

export default function TimetableTaskPage() {
  const [tasks, setTasks] = useState([] as TaskResponse[])
  
  function loadTasksForSelectedWeek(newDate: Date = new Date()) {
    const today = moment(newDate)
    const startOfWeek = today.clone().startOf('isoWeek');
    const endOfWeek = today.clone().endOf('isoWeek');
  
    TaskClient.find({
      type: TaskType.TIMELINE,
      range: {
        from: startOfWeek.format(MOMENT_FORMAT),
        to: endOfWeek.format(MOMENT_FORMAT)
      }
    }).then(newTasks => setTasks(newTasks))
  }
  
  function onAppointmentAdded(e: AppointmentAddedEvent) {
    TaskClient.create({
      ...e.appointmentData as {
        title: string,
        description: string,
        start: string,
        end: string
      },
      status: TaskStatus.NONE,
      type: TaskType.TIMELINE
    }).then(() => loadTasksForSelectedWeek())
  }
  
  function onAppointmentDeleted(e: AppointmentDeletedEvent) {
    TaskClient.delete({
      id: e.appointmentData.id
    }).then(() => loadTasksForSelectedWeek())
  }
  
  function onAppointmentUpdated(e: AppointmentUpdatedEvent) {
    console.log(e)
    TaskClient.update({
      ...e.appointmentData as any
    }).then(() => loadTasksForSelectedWeek())
  }
  
  useEffect(() => {
    loadTasksForSelectedWeek()
  }, [])
  
  return (
    <PageTemplate title="Timetable" headerComponent={HeaderContent}>
      <Scheduler
        dataSource={tasks}
        views={['week']}
        adaptivityEnabled={true}
        currentView={'week'}
        defaultCurrentDate={new Date()}
        firstDayOfWeek={1}
        cellDuration={30}
        allDayPanelMode={"hidden"}
        startDateExpr={"start"}
        endDateExpr={"end"}
        textExpr={"title"}
        allDayExpr={""}
        showAllDayPanel={false}
        onAppointmentAdded={onAppointmentAdded}
        onAppointmentDeleted={onAppointmentDeleted}
        onAppointmentUpdated={onAppointmentUpdated}
        onCurrentDateChange={loadTasksForSelectedWeek}
      />
    </PageTemplate>
  )
}