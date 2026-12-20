import React, { useState } from 'react';
import { Plus, X, ChevronDown, ChevronUp } from 'lucide-react';
import type { ThemeId } from '../types/print';
import {
  CHORE_CATEGORY_GROUPS,
  DEEP_CLEAN_DAY_OPTIONS,
  MAX_DEEP_CLEAN_TASKS,
  MAX_TASKS_PER_PERIOD,
  MAX_WEEKLY_TASKS,
  PERIOD_ORDER,
  THEME_OPTIONS,
  WEEKDAYS,
  WEEKLY_TASK_PRESETS,
  type DeepCleanItem,
  type HelperScheduleFormState,
  type PeriodId,
  type ScheduleMode,
} from '../data/scheduleDefaults';

interface ScheduleControlsProps {
  state: HelperScheduleFormState;
  onUpdateField: <K extends keyof HelperScheduleFormState>(
    field: K,
    value: HelperScheduleFormState[K]
  ) => void;
  onReset: () => void;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const COMPACT_INPUT_CLASS =
  'w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const SCHEDULE_MODES: { id: ScheduleMode; label: string }[] = [
  { id: 'both', label: 'Daily + Weekly' },
  { id: 'daily', label: 'Daily Only' },
  { id: 'weekly', label: 'Weekly Only' },
];

export function ScheduleControls({
  state,
  onUpdateField,
  onReset,
}: ScheduleControlsProps) {
  const [activePeriod, setActivePeriod] = useState<PeriodId>('morning');
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    CHORE_CATEGORY_GROUPS[0].id
  );
  const [customDailyTask, setCustomDailyTask] = useState('');
  const [customWeeklyTask, setCustomWeeklyTask] = useState('');
  const [customDeepTask, setCustomDeepTask] = useState('');
  const [customDeepDay, setCustomDeepDay] = useState<string>('Mon');
  const [showWeeklyPresets, setShowWeeklyPresets] = useState(false);

  const showDailySection = state.scheduleMode !== 'weekly';
  const showWeeklySection = state.scheduleMode !== 'daily';

  let sectionCounter = 0;
  const nextSectionNumber = () => {
    sectionCounter += 1;
    return sectionCounter;
  };

  const setupSectionNum = nextSectionNumber();
  const dailySectionNum = showDailySection ? nextSectionNumber() : null;
  const weeklySectionNum = showWeeklySection ? nextSectionNumber() : null;
  const careSectionNum = nextSectionNumber();
  const themeSectionNum = nextSectionNumber();

  const currentPeriod = state.periods[activePeriod];
  const currentCategory =
    CHORE_CATEGORY_GROUPS.find((cat) => cat.id === activeCategoryId) ??
    CHORE_CATEGORY_GROUPS[0];

  const updatePeriod = (
    periodId: PeriodId,
    updater: (prev: HelperScheduleFormState['periods'][PeriodId]) => HelperScheduleFormState['periods'][PeriodId]
  ) => {
    onUpdateField('periods', {
      ...state.periods,
      [periodId]: updater(state.periods[periodId]),
    });
  };

  const toggleDailyPreset = (taskText: string) => {
    updatePeriod(activePeriod, (period) => {
      const exists = period.tasks.includes(taskText);
      if (exists) {
        return {
          ...period,
          tasks: period.tasks.filter((t) => t !== taskText),
        };
      }
      if (period.tasks.length >= MAX_TASKS_PER_PERIOD) {
        return period;
      }
      return {
        ...period,
        tasks: [...period.tasks, taskText],
      };
    });
  };

  const handleAddDailyTask = () => {
    const trimmed = customDailyTask.trim().slice(0, 68);
    if (!trimmed || currentPeriod.tasks.length >= MAX_TASKS_PER_PERIOD) {
      return;
    }
    if (!currentPeriod.tasks.includes(trimmed)) {
      updatePeriod(activePeriod, (period) => ({
        ...period,
        tasks: [...period.tasks, trimmed],
      }));
    }
    setCustomDailyTask('');
  };

  const handleRemoveDailyTask = (index: number) => {
    updatePeriod(activePeriod, (period) => ({
      ...period,
      tasks: period.tasks.filter((_, i) => i !== index),
    }));
  };

  const handleToggleRestDay = (dayIdx: number) => {
    const isRest = state.restDays.includes(dayIdx);
    const next = isRest
      ? state.restDays.filter((d) => d !== dayIdx)
      : [...state.restDays, dayIdx].sort((a, b) => a - b);
    onUpdateField('restDays', next);
  };

  const handleToggleWeeklyPreset = (taskText: string) => {
    const exists = state.weeklyTasks.includes(taskText);
    if (exists) {
      onUpdateField(
        'weeklyTasks',
        state.weeklyTasks.filter((t) => t !== taskText)
      );
      return;
    }
    if (state.weeklyTasks.length >= MAX_WEEKLY_TASKS) {
      return;
    }
    onUpdateField('weeklyTasks', [...state.weeklyTasks, taskText]);
  };

  const handleAddWeeklyTask = () => {
    const trimmed = customWeeklyTask.trim().slice(0, 54);
    if (!trimmed || state.weeklyTasks.length >= MAX_WEEKLY_TASKS) {
      return;
    }
    if (!state.weeklyTasks.includes(trimmed)) {
      onUpdateField('weeklyTasks', [...state.weeklyTasks, trimmed]);
    }
    setCustomWeeklyTask('');
  };

  const handleRemoveWeeklyTask = (index: number) => {
    onUpdateField(
      'weeklyTasks',
      state.weeklyTasks.filter((_, i) => i !== index)
    );
  };

  const handleAddDeepClean = () => {
    const trimmed = customDeepTask.trim().slice(0, 62);
    if (!trimmed || state.deepCleanTasks.length >= MAX_DEEP_CLEAN_TASKS) {
      return;
    }
    const nextItem: DeepCleanItem = {
      id: `dc-${Date.now()}`,
      task: trimmed,
      day: customDeepDay,
    };
    onUpdateField('deepCleanTasks', [...state.deepCleanTasks, nextItem]);
    setCustomDeepTask('');
  };

  const handleUpdateDeepCleanDay = (id: string, day: string) => {
    onUpdateField(
      'deepCleanTasks',
      state.deepCleanTasks.map((item) => (item.id === id ? { ...item, day } : item))
    );
  };

  const handleRemoveDeepClean = (id: string) => {
    onUpdateField(
      'deepCleanTasks',
      state.deepCleanTasks.filter((item) => item.id !== id)
    );
  };

  const restDaySummary =
    state.restDays.length > 0
      ? `Off duty: ${WEEKDAYS.filter((d) => state.restDays.includes(d.index))
          .map((d) => d.short)
          .join(', ')}`
      : 'No rest days marked';

  return (
    <>
      {/* 1. Schedule Setup */}
      <section aria-labelledby="section-setup" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-setup" className="text-xs font-semibold text-slate-900">
            {setupSectionNum}. Schedule Setup
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Sheet Mode Segmented Control */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Sheet Pack</span>
          <div
            role="group"
            aria-label="Schedule sheet mode"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {SCHEDULE_MODES.map((mode) => {
              const selected = state.scheduleMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onUpdateField('scheduleMode', mode.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    selected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Sheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {state.sheetTitle.length}/64
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={state.sheetTitle}
            maxLength={64}
            onChange={(e) => onUpdateField('sheetTitle', e.target.value)}
            placeholder="Household Helper Schedule"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="helper-name" className="text-xs font-medium text-slate-700 block">
              Helper Name
            </label>
            <input
              id="helper-name"
              type="text"
              value={state.helperName}
              maxLength={40}
              onChange={(e) => onUpdateField('helperName', e.target.value)}
              placeholder="Maria Santos"
              className={COMPACT_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="household-name" className="text-xs font-medium text-slate-700 block">
              Household
            </label>
            <input
              id="household-name"
              type="text"
              value={state.householdName}
              maxLength={48}
              onChange={(e) => onUpdateField('householdName', e.target.value)}
              placeholder="The Miller Family"
              className={COMPACT_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="work-hours" className="text-xs font-medium text-slate-700 block">
              Working Hours
            </label>
            <input
              id="work-hours"
              type="text"
              value={state.workHours}
              maxLength={36}
              onChange={(e) => onUpdateField('workHours', e.target.value)}
              placeholder="7:00 AM – 8:30 PM"
              className={COMPACT_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="week-label" className="text-xs font-medium text-slate-700 block">
              Week Label
            </label>
            <input
              id="week-label"
              type="text"
              value={state.weekLabel}
              maxLength={44}
              onChange={(e) => onUpdateField('weekLabel', e.target.value)}
              placeholder="Week of ________________"
              className={COMPACT_INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      {/* 2. Daily Time Blocks & Chores */}
      {showDailySection && dailySectionNum !== null ? (
        <>
          <div className="border-t border-slate-100" />
          <section aria-labelledby="section-daily" className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 id="section-daily" className="text-xs font-semibold text-slate-900">
                {dailySectionNum}. Daily Time Blocks &amp; Chores
              </h2>
              <span className="text-[11px] text-slate-500 font-mono font-tabular">
                {currentPeriod.tasks.length}/{MAX_TASKS_PER_PERIOD} tasks
              </span>
            </div>

            {/* Period Switcher */}
            <div
              role="tablist"
              aria-label="Daily time periods"
              className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {PERIOD_ORDER.map((periodId) => {
                const p = state.periods[periodId];
                const isSelected = activePeriod === periodId;
                return (
                  <button
                    key={periodId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePeriod(periodId)}
                    className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap font-tabular transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {`${p.label.trim() || periodId} (${p.tasks.length})`}
                  </button>
                );
              })}
            </div>

            {/* Custom Period Heading & Time Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label
                  htmlFor="period-label"
                  className="text-xs font-medium text-slate-700 block"
                >
                  Block Title
                </label>
                <input
                  id="period-label"
                  type="text"
                  value={currentPeriod.label}
                  maxLength={24}
                  onChange={(e) =>
                    updatePeriod(activePeriod, (prev) => ({
                      ...prev,
                      label: e.target.value,
                    }))
                  }
                  className={COMPACT_INPUT_CLASS}
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="period-time"
                  className="text-xs font-medium text-slate-700 block"
                >
                  Time Window
                </label>
                <input
                  id="period-time"
                  type="text"
                  value={currentPeriod.timeRange}
                  maxLength={28}
                  onChange={(e) =>
                    updatePeriod(activePeriod, (prev) => ({
                      ...prev,
                      timeRange: e.target.value,
                    }))
                  }
                  placeholder="7:00 AM – 12:00 PM"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>
            </div>

            {/* Active Period Tasks List */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">
                  Selected Tasks ({currentPeriod.label || activePeriod})
                </span>
                {currentPeriod.tasks.length > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      updatePeriod(activePeriod, (prev) => ({ ...prev, tasks: [] }))
                    }
                    className="text-[11px] font-medium text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    Clear block
                  </button>
                ) : null}
              </div>

              {currentPeriod.tasks.length > 0 ? (
                <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-white overflow-hidden">
                  {currentPeriod.tasks.map((task, idx) => (
                    <li
                      key={`${activePeriod}-item-${idx}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-slate-800"
                    >
                      <span className="min-w-0 truncate">{task}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDailyTask(idx)}
                        aria-label={`Remove ${task}`}
                        className="shrink-0 p-1 -mr-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 py-2 px-3 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                  No tasks selected — blank write-in lines will print for this time block.
                </p>
              )}
            </div>

            {/* Add Custom Daily Task */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customDailyTask}
                maxLength={68}
                disabled={currentPeriod.tasks.length >= MAX_TASKS_PER_PERIOD}
                onChange={(e) => setCustomDailyTask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddDailyTask();
                  }
                }}
                placeholder={
                  currentPeriod.tasks.length >= MAX_TASKS_PER_PERIOD
                    ? `Max ${MAX_TASKS_PER_PERIOD} tasks per block`
                    : `Add custom ${activePeriod} chore...`
                }
                aria-label={`Add custom ${activePeriod} chore`}
                className={COMPACT_INPUT_CLASS}
              />
              <button
                type="button"
                onClick={handleAddDailyTask}
                disabled={
                  !customDailyTask.trim() ||
                  currentPeriod.tasks.length >= MAX_TASKS_PER_PERIOD
                }
                className="min-h-[38px] px-3 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>

            {/* Curated Chore Preset Checklist by Category */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="chore-category"
                  className="text-xs font-medium text-slate-700"
                >
                  Quick-Check Household Chores
                </label>
                <span className="text-[11px] text-slate-400">
                  Adds to {currentPeriod.label || activePeriod}
                </span>
              </div>

              <select
                id="chore-category"
                value={activeCategoryId}
                onChange={(e) => setActiveCategoryId(e.target.value)}
                className={COMPACT_INPUT_CLASS}
              >
                {CHORE_CATEGORY_GROUPS.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>

              <div className="space-y-1.5 pt-0.5">
                {currentCategory.presets.map((preset) => {
                  const isChecked = currentPeriod.tasks.includes(preset);
                  const isDisabled =
                    !isChecked && currentPeriod.tasks.length >= MAX_TASKS_PER_PERIOD;
                  return (
                    <label
                      key={preset}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg border text-xs transition-colors ${
                        isChecked
                          ? 'border-slate-900 bg-slate-50 text-slate-900 font-medium cursor-pointer'
                          : isDisabled
                            ? 'border-slate-100 bg-slate-50/40 text-slate-400 cursor-not-allowed'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={isDisabled}
                        onChange={() => toggleDailyPreset(preset)}
                        className="w-4 h-4 rounded border-slate-300 accent-slate-900 shrink-0 cursor-pointer"
                      />
                      <span className="leading-snug">{preset}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      ) : null}

      {/* 3. Weekly Grid & Deep Clean */}
      {showWeeklySection && weeklySectionNum !== null ? (
        <>
          <div className="border-t border-slate-100" />
          <section aria-labelledby="section-weekly" className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 id="section-weekly" className="text-xs font-semibold text-slate-900">
                {weeklySectionNum}. Weekly Grid &amp; Deep Clean
              </h2>
              <span className="text-[11px] text-slate-500 whitespace-nowrap">
                {restDaySummary}
              </span>
            </div>

            {/* Mon–Sun Rest Day Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-700 block">
                Mark Rest Day(s) — Mon to Sun
              </span>
              <div
                role="group"
                aria-label="Select weekly rest days"
                className="grid grid-cols-7 gap-1"
              >
                {WEEKDAYS.map((day) => {
                  const isRest = state.restDays.includes(day.index);
                  return (
                    <button
                      key={day.short}
                      type="button"
                      aria-pressed={isRest}
                      onClick={() => handleToggleRestDay(day.index)}
                      className={`min-h-[34px] px-1 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                        isRest
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {day.short}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                Selected days appear shaded as OFF / REST in the 7-day grid.
              </p>
            </div>

            {/* Weekly Tracker Rows */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Weekly Tracker Rows
                </span>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {state.weeklyTasks.length}/{MAX_WEEKLY_TASKS}
                </span>
              </div>

              <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-white overflow-hidden">
                {state.weeklyTasks.map((task, idx) => (
                  <li
                    key={`wk-list-${idx}`}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-slate-800"
                  >
                    <span className="min-w-0 truncate">{task}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveWeeklyTask(idx)}
                      aria-label={`Remove ${task}`}
                      className="shrink-0 p-1 -mr-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customWeeklyTask}
                  maxLength={54}
                  disabled={state.weeklyTasks.length >= MAX_WEEKLY_TASKS}
                  onChange={(e) => setCustomWeeklyTask(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddWeeklyTask();
                    }
                  }}
                  placeholder={
                    state.weeklyTasks.length >= MAX_WEEKLY_TASKS
                      ? `Max ${MAX_WEEKLY_TASKS} rows reached`
                      : 'Add weekly tracker chore...'
                  }
                  aria-label="Add weekly tracker chore"
                  className={COMPACT_INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={handleAddWeeklyTask}
                  disabled={
                    !customWeeklyTask.trim() ||
                    state.weeklyTasks.length >= MAX_WEEKLY_TASKS
                  }
                  className="min-h-[38px] px-3 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowWeeklyPresets((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-700 hover:border-slate-300 transition-colors cursor-pointer"
              >
                <span>Browse Weekly Chore Presets</span>
                {showWeeklyPresets ? (
                  <ChevronUp className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {showWeeklyPresets ? (
                <div className="space-y-1.5 pt-0.5">
                  {WEEKLY_TASK_PRESETS.map((preset) => {
                    const checked = state.weeklyTasks.includes(preset);
                    const disabled =
                      !checked && state.weeklyTasks.length >= MAX_WEEKLY_TASKS;
                    return (
                      <label
                        key={preset}
                        className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg border text-xs ${
                          checked
                            ? 'border-slate-900 bg-slate-50 text-slate-900 font-medium cursor-pointer'
                            : disabled
                              ? 'border-slate-100 text-slate-400 cursor-not-allowed'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 cursor-pointer'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={disabled}
                          onChange={() => handleToggleWeeklyPreset(preset)}
                          className="w-4 h-4 rounded border-slate-300 accent-slate-900 shrink-0"
                        />
                        <span>{preset}</span>
                      </label>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Weekly Deep-Clean Rotation */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.showDeepClean}
                    onChange={(e) => onUpdateField('showDeepClean', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
                  />
                  <span>Weekly Deep-Clean Rotation</span>
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {state.deepCleanTasks.length}/{MAX_DEEP_CLEAN_TASKS}
                </span>
              </div>

              {state.showDeepClean ? (
                <div className="space-y-2">
                  <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-white overflow-hidden">
                    {state.deepCleanTasks.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-2 px-2.5 py-2 text-xs text-slate-800"
                      >
                        <span className="min-w-0 flex-1 truncate">{item.task}</span>
                        <select
                          value={item.day}
                          aria-label={`Assigned day for ${item.task}`}
                          onChange={(e) => handleUpdateDeepCleanDay(item.id, e.target.value)}
                          className="min-h-[30px] px-1.5 py-0.5 text-base lg:text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none shrink-0"
                        >
                          {DEEP_CLEAN_DAY_OPTIONS.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleRemoveDeepClean(item.id)}
                          aria-label={`Remove ${item.task}`}
                          className="shrink-0 p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={customDeepTask}
                      maxLength={62}
                      disabled={state.deepCleanTasks.length >= MAX_DEEP_CLEAN_TASKS}
                      onChange={(e) => setCustomDeepTask(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddDeepClean();
                        }
                      }}
                      placeholder={
                        state.deepCleanTasks.length >= MAX_DEEP_CLEAN_TASKS
                          ? `Max ${MAX_DEEP_CLEAN_TASKS} deep-clean tasks`
                          : 'Add deep-clean task...'
                      }
                      aria-label="Add deep-clean task"
                      className={COMPACT_INPUT_CLASS}
                    />
                    <select
                      value={customDeepDay}
                      aria-label="Day for new deep-clean task"
                      onChange={(e) => setCustomDeepDay(e.target.value)}
                      className="min-h-[38px] px-2 py-1.5 text-base lg:text-xs font-medium text-slate-800 bg-slate-50/70 border border-slate-300 rounded-xl focus:border-slate-900 focus:outline-none shrink-0"
                    >
                      {DEEP_CLEAN_DAY_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleAddDeepClean}
                      disabled={
                        !customDeepTask.trim() ||
                        state.deepCleanTasks.length >= MAX_DEEP_CLEAN_TASKS
                      }
                      className="min-h-[38px] px-2.5 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label="Add deep-clean item"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </>
      ) : null}

      <div className="border-t border-slate-100" />

      {/* 4. Care Notes, Contacts & Sign-Off */}
      <section aria-labelledby="section-care" className="space-y-3.5">
        <h2 id="section-care" className="text-xs font-semibold text-slate-900">
          {careSectionNum}. Care Notes, Contacts &amp; Sign-Off
        </h2>

        {/* Sheet Options Checkboxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-800 cursor-pointer hover:border-slate-300">
            <input
              type="checkbox"
              checked={state.showCheckboxes}
              onChange={(e) => onUpdateField('showCheckboxes', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 shrink-0 cursor-pointer"
            />
            <span>Completion Boxes</span>
          </label>

          <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-800 cursor-pointer hover:border-slate-300">
            <input
              type="checkbox"
              checked={state.showSignOff}
              onChange={(e) => onUpdateField('showSignOff', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 shrink-0 cursor-pointer"
            />
            <span>Weekly Sign-Off</span>
          </label>
        </div>

        {/* Special Care Reminders */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={state.showCareReminders}
                onChange={(e) => onUpdateField('showCareReminders', e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
              <span>Special Care (Kids / Seniors / Pets)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {state.careReminders.length}/240
            </span>
          </div>
          {state.showCareReminders ? (
            <textarea
              rows={3}
              value={state.careReminders}
              maxLength={240}
              onChange={(e) => onUpdateField('careReminders', e.target.value)}
              placeholder="Allergies, nap times, medication reminders, or pet feeding rules..."
              aria-label="Special care reminders"
              className={`${INPUT_CLASS} resize-y leading-relaxed`}
            />
          ) : null}
        </div>

        {/* Emergency Contacts & Household Notes */}
        <div className="space-y-2.5">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={state.showContactsAndNotes}
              onChange={(e) => onUpdateField('showContactsAndNotes', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            <span>Emergency Contacts &amp; Household Notes</span>
          </label>

          {state.showContactsAndNotes ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={state.primaryContactLabel}
                  maxLength={28}
                  onChange={(e) => onUpdateField('primaryContactLabel', e.target.value)}
                  placeholder="Employer (Sarah)"
                  aria-label="Primary contact label"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  value={state.primaryContactValue}
                  maxLength={44}
                  onChange={(e) => onUpdateField('primaryContactValue', e.target.value)}
                  placeholder="(555) 234-8910"
                  aria-label="Primary contact phone"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={state.secondaryContactLabel}
                  maxLength={28}
                  onChange={(e) => onUpdateField('secondaryContactLabel', e.target.value)}
                  placeholder="Emergency / Clinic"
                  aria-label="Secondary contact label"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  value={state.secondaryContactValue}
                  maxLength={44}
                  onChange={(e) => onUpdateField('secondaryContactValue', e.target.value)}
                  placeholder="911 · Pediatrics (555) 402-1180"
                  aria-label="Secondary contact phone"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>

              {showDailySection ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="household-notes"
                      className="text-xs font-medium text-slate-700"
                    >
                      Household Notes
                    </label>
                    <span className="text-[11px] text-slate-400 font-mono font-tabular">
                      {state.householdNotes.length}/220
                    </span>
                  </div>
                  <textarea
                    id="household-notes"
                    rows={2}
                    value={state.householdNotes}
                    maxLength={220}
                    onChange={(e) => onUpdateField('householdNotes', e.target.value)}
                    placeholder="Grocery restock alerts, delivery instructions, or quiet hours..."
                    className={`${INPUT_CLASS} resize-y leading-relaxed`}
                  />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 5. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            {themeSectionNum}. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = state.themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUpdateField('themeId', option.id as ThemeId)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
