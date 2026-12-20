import type { PaperSize, ThemeId, ThemeOption } from '../types/print';

export type ScheduleMode = 'both' | 'daily' | 'weekly';
export type PeriodId = 'morning' | 'afternoon' | 'evening';

export interface DailyPeriodState {
  label: string;
  timeRange: string;
  tasks: string[];
}

export interface DeepCleanItem {
  id: string;
  task: string;
  day: string;
}

export interface ChoreCategoryGroup {
  id: string;
  name: string;
  presets: string[];
}

export interface HelperScheduleFormState extends Record<string, unknown> {
  scheduleMode: ScheduleMode;
  paperSize: PaperSize;
  themeId: ThemeId;
  sheetTitle: string;
  helperName: string;
  householdName: string;
  workHours: string;
  weekLabel: string;
  periods: Record<PeriodId, DailyPeriodState>;
  restDays: number[];
  weeklyTasks: string[];
  deepCleanTasks: DeepCleanItem[];
  careReminders: string;
  primaryContactLabel: string;
  primaryContactValue: string;
  secondaryContactLabel: string;
  secondaryContactValue: string;
  householdNotes: string;
  showCheckboxes: boolean;
  showCareReminders: boolean;
  showContactsAndNotes: boolean;
  showDeepClean: boolean;
  showSignOff: boolean;
}

export interface ThemeVectorPalette {
  pageFill: string;
  frameStroke: string;
  frameWidth: number;
  innerFrameStroke: string | null;
  accentColor: string;
  softBandFill: string;
  restColFill: string;
  restTextFill: string;
  dividerStroke: string;
  checkboxStroke: string;
  checkboxFill: string;
  headingFill: string;
  bodyFill: string;
  mutedTextFill: string;
  headerBandFill: string | null;
  headerBandText: string;
  headerBandSubtext: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
}

export const TOOL_SLUG = 'helper-daily-weekly-schedule-maker';
export const MAX_TASKS_PER_PERIOD = 8;
export const MAX_WEEKLY_TASKS = 10;
export const MAX_DEEP_CLEAN_TASKS = 8;

export const PERIOD_ORDER: PeriodId[] = ['morning', 'afternoon', 'evening'];

export const WEEKDAYS = [
  { index: 0, short: 'Mon', label: 'Monday' },
  { index: 1, short: 'Tue', label: 'Tuesday' },
  { index: 2, short: 'Wed', label: 'Wednesday' },
  { index: 3, short: 'Thu', label: 'Thursday' },
  { index: 4, short: 'Fri', label: 'Friday' },
  { index: 5, short: 'Sat', label: 'Saturday' },
  { index: 6, short: 'Sun', label: 'Sunday' },
] as const;

export const DEEP_CLEAN_DAY_OPTIONS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
  'Flex',
] as const;

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white minimalist layout for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#71717A]'],
  },
  {
    id: 'warm-sage',
    name: 'Warm Sage',
    description: 'Calm botanical sage header band with clean charcoal type',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#4F6F52]', 'bg-[#E9F0EA]'],
  },
  {
    id: 'soft-terracotta',
    name: 'Soft Terracotta',
    description: 'Warm sand paper with flat terracotta accents & espresso type',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#3A2B24]'],
  },
  {
    id: 'classic-navy',
    name: 'Classic Navy',
    description: 'Navy double-rule inset border with antique gold & classic serif',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
];

export const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: '#18181B',
    frameWidth: 0.9,
    innerFrameStroke: null,
    accentColor: '#18181B',
    softBandFill: '#F4F4F5',
    restColFill: '#F4F4F5',
    restTextFill: '#71717A',
    dividerStroke: '#D4D4D8',
    checkboxStroke: '#27272A',
    checkboxFill: '#FFFFFF',
    headingFill: '#111111',
    bodyFill: '#27272A',
    mutedTextFill: '#666666',
    headerBandFill: null,
    headerBandText: '#111111',
    headerBandSubtext: '#52525B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'warm-sage': {
    pageFill: '#FFFFFF',
    frameStroke: '#4F6F52',
    frameWidth: 1,
    innerFrameStroke: null,
    accentColor: '#4F6F52',
    softBandFill: '#EEF4EF',
    restColFill: '#F1F5F2',
    restTextFill: '#5C7360',
    dividerStroke: '#D3E0D5',
    checkboxStroke: '#4F6F52',
    checkboxFill: '#FFFFFF',
    headingFill: '#1E2D20',
    bodyFill: '#2C3B2E',
    mutedTextFill: '#5B6E5E',
    headerBandFill: '#4F6F52',
    headerBandText: '#FFFFFF',
    headerBandSubtext: '#DDE9DF',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'soft-terracotta': {
    pageFill: '#FAF5EE',
    frameStroke: '#C66B4E',
    frameWidth: 1.1,
    innerFrameStroke: null,
    accentColor: '#C66B4E',
    softBandFill: '#F2E5D7',
    restColFill: '#F2E7DC',
    restTextFill: '#9B6B58',
    dividerStroke: '#DFCABB',
    checkboxStroke: '#B55E42',
    checkboxFill: '#FAF5EE',
    headingFill: '#3A2B24',
    bodyFill: '#4A382F',
    mutedTextFill: '#7D6356',
    headerBandFill: '#C66B4E',
    headerBandText: '#FAF5EE',
    headerBandSubtext: '#F6E2D7',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'classic-navy': {
    pageFill: '#FFFFFF',
    frameStroke: '#1B365D',
    frameWidth: 1.4,
    innerFrameStroke: '#1B365D',
    accentColor: '#A6864B',
    softBandFill: '#F3F5F8',
    restColFill: '#F4F6F9',
    restTextFill: '#64748B',
    dividerStroke: '#CBD5E1',
    checkboxStroke: '#1B365D',
    checkboxFill: '#FFFFFF',
    headingFill: '#1B365D',
    bodyFill: '#24344D',
    mutedTextFill: '#5A6D88',
    headerBandFill: null,
    headerBandText: '#1B365D',
    headerBandSubtext: '#4B5F7C',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
  },
};

export const CHORE_CATEGORY_GROUPS: ChoreCategoryGroup[] = [
  {
    id: 'cooking',
    name: 'Cooking & Kitchen',
    presets: [
      'Prepare breakfast & pack lunches',
      'Prep & cook family lunch',
      'Cook family dinner & set table',
      'Wash dishes & load dishwasher',
      'Wipe counters, stove & sink',
      'Check groceries & restock pantry',
    ],
  },
  {
    id: 'laundry',
    name: 'Laundry & Linens',
    presets: [
      'Start morning laundry & hang to dry',
      'Fold, iron & put away clean laundry',
      'Sort darks, whites & delicates',
      'Refresh towels & tidy bedrooms',
    ],
  },
  {
    id: 'kids',
    name: 'Kids & School Run',
    presets: [
      'School drop-off & morning routine',
      'School pick-up & afternoon snack',
      'Supervise homework & playtime',
      'Prepare school uniforms & backpacks',
    ],
  },
  {
    id: 'pets',
    name: 'Pet Care',
    presets: [
      'Feed pets & refresh water bowls',
      'Morning dog walk & paw wipe',
      'Evening dog walk & pet dinner',
      'Clean litter box / pet area',
    ],
  },
  {
    id: 'cleaning',
    name: 'Cleaning & Tidying',
    presets: [
      'Make beds & tidy living areas',
      'Sweep & vacuum main floors',
      'Quick bathroom wipe & restock',
      'Take out trash & recycling',
      'Evening tidy-up & lock doors',
    ],
  },
  {
    id: 'care',
    name: 'Baby & Senior Care',
    presets: [
      'Sterilize baby bottles & prep milk',
      'Assist senior with morning medication',
      'Evening medication & comfort check',
      'Tidy nursery & restock diaper station',
    ],
  },
];

export const WEEKLY_TASK_PRESETS: string[] = [
  'Meal prep & daily cooking',
  'Kitchen counters, dishes & sink',
  'Laundry wash, fold & iron',
  'School drop-off & pick-up',
  'Pet feeding, water & walks',
  'Sweep & vacuum living areas',
  'Tidy bedrooms & make beds',
  'Bathroom wipe-down & towels',
  'Empty trash & recycling bins',
  'Check groceries & household supplies',
];

export const DEFAULT_SCHEDULE_STATE: HelperScheduleFormState = {
  scheduleMode: 'both',
  paperSize: 'letter',
  themeId: 'ink-saver',
  sheetTitle: 'Household Helper Schedule',
  helperName: 'Maria Santos',
  householdName: 'The Miller Family',
  workHours: '7:00 AM – 8:30 PM',
  weekLabel: 'Week of ________________',
  periods: {
    morning: {
      label: 'Morning',
      timeRange: '7:00 AM – 12:00 PM',
      tasks: [
        'Prepare breakfast & pack lunches',
        'School drop-off & morning routine',
        'Feed pets & refresh water bowls',
        'Make beds & tidy living areas',
        'Start morning laundry & hang to dry',
        'Sweep & vacuum main floors',
      ],
    },
    afternoon: {
      label: 'Afternoon',
      timeRange: '12:00 PM – 5:00 PM',
      tasks: [
        'Prep & cook family lunch',
        'Fold, iron & put away clean laundry',
        'School pick-up & afternoon snack',
        'Quick bathroom wipe & restock',
        'Check groceries & restock pantry',
      ],
    },
    evening: {
      label: 'Evening',
      timeRange: '5:00 PM – 8:30 PM',
      tasks: [
        'Cook family dinner & set table',
        'Evening dog walk & pet dinner',
        'Wash dishes & load dishwasher',
        'Wipe counters, stove & sink',
        'Take out trash & recycling',
        'Evening tidy-up & lock doors',
      ],
    },
  },
  restDays: [6],
  weeklyTasks: [
    'Meal prep & daily cooking',
    'Kitchen counters, dishes & sink',
    'Laundry wash, fold & iron',
    'School drop-off & pick-up',
    'Pet feeding, water & walks',
    'Sweep & vacuum living areas',
    'Bathroom wipe-down & towels',
    'Empty trash & recycling bins',
  ],
  deepCleanTasks: [
    { id: 'dc-1', task: 'Change & wash all bed linens', day: 'Mon' },
    { id: 'dc-2', task: 'Sanitize refrigerator & organize pantry', day: 'Tue' },
    { id: 'dc-3', task: 'Deep scrub bathrooms & descale taps', day: 'Wed' },
    { id: 'dc-4', task: 'Mop & disinfect kitchen and main floors', day: 'Thu' },
    { id: 'dc-5', task: 'Dust ceiling fans, vents & window sills', day: 'Fri' },
    { id: 'dc-6', task: 'Wipe kitchen cabinets & small appliances', day: 'Sat' },
  ],
  careReminders:
    'Kids: No peanuts or tree nuts in snacks. Leo finishes soccer at 4:30 PM (Tue/Thu). Dog (Milo): 1 scoop dry kibble at 7:30 AM & 6:00 PM — keep chocolate and grapes out of reach.',
  primaryContactLabel: 'Employer (Sarah)',
  primaryContactValue: '(555) 234-8910',
  secondaryContactLabel: 'Emergency / Clinic',
  secondaryContactValue: '911 · Oakridge Pediatrics (555) 402-1180',
  householdNotes:
    'Please text Sarah by 2:00 PM if milk, eggs, or laundry detergent run low. Delivery packages can be placed inside the mudroom.',
  showCheckboxes: true,
  showCareReminders: true,
  showContactsAndNotes: true,
  showDeepClean: true,
  showSignOff: true,
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_MODES = new Set<ScheduleMode>(['both', 'daily', 'weekly']);
const VALID_DAYS = new Set<string>(DEEP_CLEAN_DAY_OPTIONS);

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  return typeof value === 'string' ? value.slice(0, maxLen) : fallback;
}

function sanitizeStringArray(
  value: unknown,
  fallback: string[],
  maxItems: number,
  maxItemLen: number
): string[] {
  if (!Array.isArray(value)) {
    return [...fallback];
  }
  const cleaned = value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxItemLen))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
  return cleaned;
}

function sanitizePeriod(
  rawPeriod: unknown,
  fallback: DailyPeriodState
): DailyPeriodState {
  if (!rawPeriod || typeof rawPeriod !== 'object' || Array.isArray(rawPeriod)) {
    return { ...fallback, tasks: [...fallback.tasks] };
  }
  const record = rawPeriod as Record<string, unknown>;
  return {
    label: sanitizeString(record.label, fallback.label, 24),
    timeRange: sanitizeString(record.timeRange, fallback.timeRange, 28),
    tasks: sanitizeStringArray(record.tasks, fallback.tasks, MAX_TASKS_PER_PERIOD, 68),
  };
}

function sanitizeDeepClean(
  rawItems: unknown,
  fallback: DeepCleanItem[]
): DeepCleanItem[] {
  if (!Array.isArray(rawItems)) {
    return fallback.map((item) => ({ ...item }));
  }
  const cleaned: DeepCleanItem[] = [];
  for (let i = 0; i < rawItems.length && cleaned.length < MAX_DEEP_CLEAN_TASKS; i += 1) {
    const entry = rawItems[i];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      continue;
    }
    const record = entry as Record<string, unknown>;
    const task =
      typeof record.task === 'string' ? record.task.trim().slice(0, 62) : '';
    if (!task) {
      continue;
    }
    const day =
      typeof record.day === 'string' && VALID_DAYS.has(record.day)
        ? record.day
        : 'Flex';
    const id =
      typeof record.id === 'string' && record.id.trim().length > 0
        ? record.id.slice(0, 24)
        : `dc-${i + 1}`;
    cleaned.push({ id, task, day });
  }
  return cleaned;
}

export function sanitizeScheduleFormState(
  raw: Record<string, unknown>,
  defaults: HelperScheduleFormState
): HelperScheduleFormState {
  const scheduleMode: ScheduleMode =
    typeof raw.scheduleMode === 'string' && VALID_MODES.has(raw.scheduleMode as ScheduleMode)
      ? (raw.scheduleMode as ScheduleMode)
      : defaults.scheduleMode;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  const rawPeriods =
    raw.periods && typeof raw.periods === 'object' && !Array.isArray(raw.periods)
      ? (raw.periods as Record<string, unknown>)
      : {};

  const periods: Record<PeriodId, DailyPeriodState> = {
    morning: sanitizePeriod(rawPeriods.morning, defaults.periods.morning),
    afternoon: sanitizePeriod(rawPeriods.afternoon, defaults.periods.afternoon),
    evening: sanitizePeriod(rawPeriods.evening, defaults.periods.evening),
  };

  let restDays: number[] = [...defaults.restDays];
  if (Array.isArray(raw.restDays)) {
    const uniqueDays = new Set<number>();
    for (const dayIdx of raw.restDays) {
      if (typeof dayIdx === 'number' && Number.isInteger(dayIdx) && dayIdx >= 0 && dayIdx <= 6) {
        uniqueDays.add(dayIdx);
      }
    }
    restDays = Array.from(uniqueDays).sort((a, b) => a - b);
  }

  return {
    scheduleMode,
    paperSize,
    themeId,
    sheetTitle: sanitizeString(raw.sheetTitle, defaults.sheetTitle, 64),
    helperName: sanitizeString(raw.helperName, defaults.helperName, 40),
    householdName: sanitizeString(raw.householdName, defaults.householdName, 48),
    workHours: sanitizeString(raw.workHours, defaults.workHours, 36),
    weekLabel: sanitizeString(raw.weekLabel, defaults.weekLabel, 44),
    periods,
    restDays,
    weeklyTasks: sanitizeStringArray(raw.weeklyTasks, defaults.weeklyTasks, MAX_WEEKLY_TASKS, 54),
    deepCleanTasks: sanitizeDeepClean(raw.deepCleanTasks, defaults.deepCleanTasks),
    careReminders: sanitizeString(raw.careReminders, defaults.careReminders, 240),
    primaryContactLabel: sanitizeString(raw.primaryContactLabel, defaults.primaryContactLabel, 28),
    primaryContactValue: sanitizeString(raw.primaryContactValue, defaults.primaryContactValue, 44),
    secondaryContactLabel: sanitizeString(
      raw.secondaryContactLabel,
      defaults.secondaryContactLabel,
      28
    ),
    secondaryContactValue: sanitizeString(
      raw.secondaryContactValue,
      defaults.secondaryContactValue,
      44
    ),
    householdNotes: sanitizeString(raw.householdNotes, defaults.householdNotes, 220),
    showCheckboxes:
      typeof raw.showCheckboxes === 'boolean' ? raw.showCheckboxes : defaults.showCheckboxes,
    showCareReminders:
      typeof raw.showCareReminders === 'boolean'
        ? raw.showCareReminders
        : defaults.showCareReminders,
    showContactsAndNotes:
      typeof raw.showContactsAndNotes === 'boolean'
        ? raw.showContactsAndNotes
        : defaults.showContactsAndNotes,
    showDeepClean:
      typeof raw.showDeepClean === 'boolean' ? raw.showDeepClean : defaults.showDeepClean,
    showSignOff: typeof raw.showSignOff === 'boolean' ? raw.showSignOff : defaults.showSignOff,
  };
}
