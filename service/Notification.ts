// @ts-ignore
import {NotificationManager} from 'react-notifications';

export enum NotificationType {
  INFO = "INFO",
  WARNING = "WARNING",
  ERROR = "ERROR"
}
export function Notify(message: string, type: NotificationType = NotificationType.INFO) {
  console.log("Notification", type, message)
  const actions = {
    [NotificationType.INFO]() {
      NotificationManager.info(message)
    },
    [NotificationType.ERROR]() {
      NotificationManager.error(message)
    },
    [NotificationType.WARNING]() {
      NotificationManager.warning(message)
    }
  }
  
  actions[type]()
}