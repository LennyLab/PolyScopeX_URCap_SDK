import { ApplicationNode } from '@universal-robots/contribution-api';

export interface WmSettingsNode extends ApplicationNode {
  type: string;
  version: string;
}
