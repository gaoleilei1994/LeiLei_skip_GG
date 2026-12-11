import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'ctrip.android.view',
  name: '携程旅行',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      desc: '点击跳过开屏广告（含「跳过广告」「N 跳过广告」）',
      matchTime: 15000,
      actionMaximum: 3,
      resetMatch: 'app',
      priorityTime: 15000,
      rules: [
        {
          key: 0,
          // 用 anyMatches：任一命中即可点，避免 matches 数组被当成「全部同时满足」
          anyMatches: [
            '[text*="跳过广告"][visibleToUser=true]',
            '[text*="跳过"][text.length<12][visibleToUser=true]',
            '[desc*="跳过广告"][visibleToUser=true]',
            '[desc*="跳过"][desc.length<12][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/13218347',
            'https://i.gkd.li/i/16335041',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '更新提示',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds:
            'ctrip.android.publicproduct.home.view.CtripHomeActivity',
          matches:
            '@ImageView[desc="关闭"][clickable=true][visibleToUser=true] <3 FrameLayout < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/13218347',
        },
      ],
    },
    {
      key: 2,
      name: '全屏广告-弹窗广告',
      desc: '点击关闭',
      rules: [
        {
          key: 0,
          fastQuery: true,
          matchTime: 10000,
          actionMaximum: 1,
          resetMatch: 'app',
          activityIds: [
            'ctrip.android.publicproduct.home.view.CtripHomeActivity',
            'ctrip.business.planthome.CtripPlantHomeActivity',
            'ctrip.android.publicproduct.home.business.activity.CtripHomeActivity',
          ],
          matches:
            '@ImageView[clickable=true][vid="a"][width<111 && height<111] <<(10-n) [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/16357287',
            'https://i.gkd.li/i/19050401',
            'https://i.gkd.li/i/20921664',
            'https://i.gkd.li/i/35824584',
          ],
          exampleUrls: 'https://e.gkd.li/4c48c69c-9f46-4349-b230-9ab6f143ffae',
        },
      ],
    },
  ],
});
