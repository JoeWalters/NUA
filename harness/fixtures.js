// Fixture data for the harness. Shaped to match what the real endpoints return
// (see server/Routes/*.js) so components mount without a controller.

export const devices = [
    {
        id: 1,
        macAddress: 'aa:bb:cc:dd:ee:01',
        name: 'Kid iPad',
        hostname: 'ipad-kid',
        ipAddress: '192.168.0.11',
        vendor: 'Apple',
        active: true,
        blocked: false,
        is_wired: false,
        signal: -54,
        network: 'LAN',
        os_name: 'iPadOS',
        device_type: 'tablet',
        tags: ['kids'],
        note: 'Bedtime schedule applies',
        pausedUntil: null,
        bonusTimeActive: false,
        dailyTimeLimit: 120,
        timeUsedToday: 45,
        watchConnection: true,
        watchOffline: false,
        blockMode: null,
        resolvedBlockMode: 'internet',
        deviceGroup: { id: 1, name: 'Kids', defaultBlockMode: 'internet' }
    },
    {
        id: 2,
        macAddress: 'aa:bb:cc:dd:ee:02',
        name: 'Teen Phone',
        hostname: 'pixel',
        ipAddress: '192.168.0.12',
        vendor: 'Google',
        active: true,
        blocked: true,
        is_wired: false,
        signal: -61,
        network: 'LAN',
        os_name: 'Android',
        device_type: 'phone',
        tags: ['teen'],
        note: '',
        pausedUntil: new Date(Date.now() + 25 * 60 * 1000).toISOString(), // paused, 25 min left
        bonusTimeActive: false,
        dailyTimeLimit: 180,
        timeUsedToday: 170,
        watchConnection: false,
        watchOffline: true,
        blockMode: 'full',
        resolvedBlockMode: 'full',
        deviceGroup: null
    },
    {
        id: 3,
        macAddress: 'aa:bb:cc:dd:ee:03',
        name: 'Living Room TV',
        hostname: 'tv-lounge',
        ipAddress: '192.168.0.13',
        vendor: 'LG Electronics',
        active: false,
        blocked: false,
        is_wired: true,
        signal: null,
        network: 'LAN',
        os_name: null,
        device_type: 'tv',
        tags: [],
        note: '',
        pausedUntil: null,
        bonusTimeActive: true,
        dailyTimeLimit: 0,
        timeUsedToday: 0,
        watchConnection: false,
        watchOffline: false
    },
    {
        id: 4,
        macAddress: 'aa:bb:cc:dd:ee:04',
        name: 'Work Laptop',
        hostname: 'macbook',
        ipAddress: '192.168.0.14',
        vendor: 'Apple',
        active: true,
        blocked: false,
        is_wired: false,
        signal: -48,
        network: 'LAN',
        os_name: 'macOS',
        device_type: 'laptop',
        tags: ['work'],
        note: 'Never restrict',
        pausedUntil: null,
        bonusTimeActive: false,
        dailyTimeLimit: 0,
        timeUsedToday: 0,
        watchConnection: false,
        watchOffline: false
    }
];

export const blockedUsers = devices
    .filter((d) => d.blocked)
    .map((d) => ({ mac: d.macAddress, name: d.name }));

export const deviceGroups = [
    { id: 1, name: 'Kids', deviceIds: [1, 2] },
    { id: 2, name: 'Media', deviceIds: [3] }
];

export const trafficRules = [
    { _id: 'rule-1', name: 'Block social', enabled: true, matching_target: 'INTERNET', action: 'BLOCK', target_devices: [], app_ids: [] },
    { _id: 'rule-2', name: 'Speed limit TV', enabled: true, matching_target: 'INTERNET', action: 'ALLOW', bandwidth_limit: { enabled: true, download_limit_kbps: 5000, upload_limit_kbps: 2000 }, target_devices: [{ mac: 'aa:bb:cc:dd:ee:03' }], app_ids: [] }
];

export const dbRules = [
    { id: 1, unifiId: 'rule-1', name: 'Block social' }
];

// /getscheduledata returns both shapes the scheduler renders: cron rows and the
// EasySched time-of-day rows.

// A recurring row as the server actually returns it: `days` is a digit string
// (see server/schema.prisma `days String?` and addEasySchedule's
// convertDOWtoString), not an array. `convertDigitsToDOW` maps '12345' to Mon-Fri.
export const ezScheduleRow = {
    id: 3, scheduletype: 'recurring', blockAllow: 'block', hour: 6, minute: 30,
    ampm: 'PM', days: '12345', date: null, oneTime: false,
    toggleSched: true, deviceId: 1, jobName: 'evening'
};

// A one-time row: `days` is null, `date` is set. Exercises the one-time branch
// of DisplayOneTimeOrRecurringSchedule and the `days: null` tolerant path.
export const ezOneTimeRow = {
    id: 4, scheduletype: 'one-time', blockAllow: 'allow', hour: 6, minute: 30,
    ampm: 'AM', days: null, date: '2026-12-01T06:30:00.000Z', oneTime: true,
    toggleSched: false, deviceId: 1, jobName: 'one-off'
};

export const schedules = {
    cronData: [
        { id: 1, crontime: '0 22 * * 1-5', crontype: 'block', toggleCron: true, deviceId: 1, jobName: 'bedtime' },
        { id: 2, crontime: '0 7 * * 1-5', crontype: 'allow', toggleCron: true, deviceId: 1, jobName: 'morning' }
    ],
    // Both EasySched shapes render now: the recurring row (digit-string days) and
    // the one-time row (date set, days null). convertDigitsToDOW tolerates both.
    ezScheduleData: [ezScheduleRow, ezOneTimeRow]
};

// /activity-log rows. `mac` is what the server calls deviceMac; eventType/detail
// are the fields the detail page renders. Device 4 has none, so the empty state
// can be exercised by pointing the scenario at /devices/4.
export const activityLog = [
    { id: 1, mac: 'aa:bb:cc:dd:ee:01', eventType: 'block', detail: 'schedule_fire', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), device_name: 'Kid iPad' },
    { id: 2, mac: 'aa:bb:cc:dd:ee:02', eventType: 'unpause', detail: 'manual_toggle', timestamp: new Date(Date.now() - 65 * 60 * 1000).toISOString(), device_name: 'Teen Phone' },
    { id: 3, mac: 'aa:bb:cc:dd:ee:01', eventType: 'bonus_start', detail: '30min', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), device_name: 'Kid iPad' }
];

export const theme = { theme: 'light' };
