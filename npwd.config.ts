import App from './src/App';
import { AdminIcon, NotificationIcon } from './icon';

export const path = '/npwd_Admin';
export default () => ({
  id: 'npwd_Admin',
  nameLocale: 'Admin',
  color: '#fff',
  backgroundColor: '#b71c1c',
  path,
  icon: AdminIcon,
  app: App,
  notificationIcon: NotificationIcon,
});
