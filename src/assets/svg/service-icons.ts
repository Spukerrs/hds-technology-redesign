export type DiagramKey =
  | 'metrology'
  | 'safety'
  | 'intralogistics'
  | 'installations'
  | 'simulation'
  | 'automation'
  | 'mechanical'
  | 'plc'
  | 'robotics'
  | 'networks';

export const serviceIconPaths: Record<DiagramKey, string> = {
  metrology:
    'M3 17l6-6 4 4 8-8M14 7h7v7M4 21h16',
  safety:
    'M12 3l7 3v5c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-3zm-2.5 9.5l2 2 3.5-3.5',
  intralogistics:
    'M3 7h11v10H3V7zm11 3h4l3 3v4h-7v-7zM7 19a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4z',
  installations:
    'M4 20h16M6 20V9l6-5 6 5v11M10 20v-5h4v5M9 11h6',
  simulation:
    'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 9l8-4.5M12 12v9M12 12L4 7.5',
  automation:
    'M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0zm-9-7v2m0 14v2M3 12h2m14 0h2',
  mechanical:
    'M10.3 4.3l1.7-1.3 1.7 1.3 2.1-.4.7 2 1.8 1-.4 2.1 1.3 1.7-1.3 1.7.4 2.1-2 .7-1 1.8-2.1-.4-1.7 1.3-1.7-1.3-2.1.4-.7-2-1.8-1 .4-2.1L3.3 12l1.3-1.7-.4-2.1 2-.7 1-1.8 2.1.4zM12 15a3 3 0 100-6 3 3 0 000 6z',
  plc:
    'M5 5h14v14H5V5zm4 4h6v6H9V9zm0-6v2m6-2v2m-6 14v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2',
  robotics:
    'M6 20h12M9 20l2-6 5-5 3 2m-3-2l-2-4-4 1m-1 8a2 2 0 11-4 0 2 2 0 014 0z',
  networks:
    'M5 12h14M5 12a7 7 0 0114 0M8.5 15.5a5 5 0 017 0M12 19h.01M4 7h16',
};
