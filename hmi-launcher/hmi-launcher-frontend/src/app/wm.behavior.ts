import {
  registerSidebarBehavior,
  registerApplicationNodeBehavior
} from '@universal-robots/contribution-api';

registerSidebarBehavior({
  factory: () => ({
    type: 'wm-open-hmi',
    version: '1.0.0',
  }),
});

registerApplicationNodeBehavior({
  factory: () => ({
    type: 'wm-hmi-settings',
    version: '1.0.0',
  }),
});