import type { RawApp, RawAppGroup } from '@gkd-kit/api';
import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups, { OPEN_AD_ORDER } from './globalGroups';

const apps = await batchImportApps(`${import.meta.dirname}/apps`);
const rawApps: RawApp[] = [];
apps.forEach((appConfig) => {
  appConfig.groups?.forEach((g: RawAppGroup) => {
    if (g.name.startsWith('开屏广告')) {
      g.order = OPEN_AD_ORDER;
    }
  });
  rawApps.push(appConfig);
});

export default defineGkdSubscription({
  id: 19941208,
  name: '磊磊跳过GG',
  version: 1,
  author: 'gaoleilei1994',
  checkUpdateUrl: './gkd.version.json5',
  supportUri: 'https://github.com/gaoleilei1994/LeiLei_skip_GG',
  categories,
  globalGroups,
  apps: rawApps,
});
