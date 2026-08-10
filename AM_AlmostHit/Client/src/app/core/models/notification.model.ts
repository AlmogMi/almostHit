
import { NotificationType, NotificationTypeUtils } from '../enums/notification-type.enum';
import * as moment from 'moment';

export class Notification {
    constructor(
        public Id: number,
        public Title: string,
        public Body: string,
        public Url: string,
        public ReceiveDateTime: Date,
        public NotificationType: NotificationType,
        public IsRead: boolean,
        public UserNumberId: string
    ) {

    }
}

export class NotificationUtils {

    static receiveTimeEgo(iAINotification: Notification): string {
        let now = moment(new Date());
        let timeEgo = moment(iAINotification.ReceiveDateTime);
        let duration = moment.duration(now.diff(timeEgo));

        if (duration.days() > 0) {
            return `לפני ${duration.days()} ימים`;
        } else if (duration.hours() > 0) {
            return `לפני ${duration.hours()} שעות`;
        } else {
            return `לפני ${duration.minutes()} דקות`;
        }
    }


}
