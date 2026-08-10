export enum NotificationType {
    Asterisk = 1,
    Cube = 2,
    Meeting = 3,
    Refresh = 4
}

export class NotificationTypeUtils {
    static getIcon(notificationType: NotificationType): string {
        if (typeof(notificationType) === 'string') {
            notificationType = <NotificationType>NotificationType['' + notificationType];
        }

        switch (notificationType) {
            case NotificationType.Asterisk:
                return 'icon-iai-asterisk';
            case NotificationType.Cube:
                return 'icon-iai-Cube';
            case NotificationType.Meeting:
                return 'icon-iai-meeting';
            case NotificationType.Refresh:
                return 'icon-iai-refresh';
            default:
                return '';
        }

    }


    static getColor(notificationType: NotificationType): string {
        if (typeof(notificationType) === 'string') {
            notificationType = <NotificationType>NotificationType['' + notificationType];
        }
        switch (notificationType) {
            case NotificationType.Asterisk:
                return 'bg-mango';
            case NotificationType.Cube:
                return 'bg-vivid-purple';
            case NotificationType.Meeting:
                return 'bg-greyish-brown';
            case NotificationType.Refresh:
                return 'bg-scarlet';
            default:
                return '';
        }

    } 
}