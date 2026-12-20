import React from 'react';
import type { HostTier, PaperConfig, ThemeId } from '../types/print';
import {
  PERIOD_ORDER,
  THEME_OPTIONS,
  THEME_PALETTES,
  WEEKDAYS,
  type HelperScheduleFormState,
  type ThemeVectorPalette,
} from '../data/scheduleDefaults';

export interface ScheduleCanvasProps {
  state: HelperScheduleFormState;
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

type SheetKind = 'daily' | 'weekly';

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, Math.max(1, maxChars - 1)).trimEnd()}...`;
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else if (!current) {
      lines.push(clampText(word, maxCharsPerLine));
      if (lines.length >= maxLines) {
        return lines;
      }
    } else {
      lines.push(current);
      if (lines.length >= maxLines) {
        const lastIdx = lines.length - 1;
        lines[lastIdx] = clampText(lines[lastIdx], maxCharsPerLine);
        return lines;
      }
      current = word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(clampText(current, maxCharsPerLine));
  }

  return lines;
}

interface PageHeaderProps {
  themeId: ThemeId;
  palette: ThemeVectorPalette;
  innerX: number;
  innerY: number;
  innerW: number;
  contentX: number;
  contentW: number;
  centerX: number;
  title: string;
  kicker: string;
  metaLeft: string;
  metaRight: string;
}

function PageHeader({
  themeId,
  palette,
  innerX,
  innerY,
  innerW,
  contentX,
  contentW,
  centerX,
  title,
  kicker,
  metaLeft,
  metaRight,
}: PageHeaderProps) {
  const isBanded = Boolean(palette.headerBandFill);
  const isClassic = themeId === 'classic-navy';

  if (isBanded && palette.headerBandFill) {
    const bandH = 62;
    return (
      <g>
        <rect
          x={innerX}
          y={innerY}
          width={innerW}
          height={bandH}
          fill={palette.headerBandFill}
        />
        <text
          x={contentX}
          y={innerY + 29}
          fill={palette.headerBandText}
          fontFamily={palette.titleFont}
          fontSize={17.5}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          {clampText(title, 40)}
        </text>
        <text
          x={contentX + contentW}
          y={innerY + 27}
          fill={palette.headerBandSubtext}
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={700}
          letterSpacing={1.1}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {kicker}
        </text>
        <text
          x={contentX}
          y={innerY + 49}
          fill={palette.headerBandSubtext}
          fontFamily={palette.bodyFont}
          fontSize={9.5}
          fontWeight={400}
          dominantBaseline="alphabetic"
        >
          {clampText(metaLeft, 64)}
        </text>
        {metaRight ? (
          <text
            x={contentX + contentW}
            y={innerY + 49}
            fill={palette.headerBandSubtext}
            fontFamily={palette.bodyFont}
            fontSize={9}
            fontWeight={400}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {clampText(metaRight, 36)}
          </text>
        ) : null}
      </g>
    );
  }

  if (isClassic) {
    return (
      <g>
        <text
          x={centerX}
          y={innerY + 20}
          fill={palette.accentColor}
          fontFamily={palette.bodyFont}
          fontSize={8}
          fontWeight={700}
          letterSpacing={1.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {kicker}
        </text>
        <text
          x={centerX}
          y={innerY + 42}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={20}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {clampText(title, 44)}
        </text>
        <text
          x={centerX}
          y={innerY + 59}
          fill={palette.mutedTextFill}
          fontFamily={palette.bodyFont}
          fontSize={9.5}
          fontWeight={400}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {clampText(
            metaRight ? `${metaLeft}  ·  ${metaRight}` : metaLeft,
            84
          )}
        </text>
        <line
          x1={contentX}
          y1={innerY + 70}
          x2={contentX + contentW}
          y2={innerY + 70}
          stroke={palette.accentColor}
          strokeWidth={0.9}
        />
      </g>
    );
  }

  // Ink Saver minimalist editorial header
  return (
    <g>
      <text
        x={contentX}
        y={innerY + 30}
        fill={palette.headingFill}
        fontFamily={palette.titleFont}
        fontSize={18.5}
        fontWeight={700}
        dominantBaseline="alphabetic"
      >
        {clampText(title, 40)}
      </text>
      <text
        x={contentX + contentW}
        y={innerY + 28}
        fill={palette.mutedTextFill}
        fontFamily={palette.metaFont}
        fontSize={8}
        fontWeight={700}
        letterSpacing={1.1}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {kicker}
      </text>
      <text
        x={contentX}
        y={innerY + 50}
        fill={palette.mutedTextFill}
        fontFamily={palette.bodyFont}
        fontSize={9.5}
        fontWeight={400}
        dominantBaseline="alphabetic"
      >
        {clampText(metaLeft, 64)}
      </text>
      {metaRight ? (
        <text
          x={contentX + contentW}
          y={innerY + 50}
          fill={palette.mutedTextFill}
          fontFamily={palette.bodyFont}
          fontSize={9}
          fontWeight={400}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {clampText(metaRight, 36)}
        </text>
      ) : null}
      <line
        x1={contentX}
        y1={innerY + 62}
        x2={contentX + contentW}
        y2={innerY + 62}
        stroke={palette.headingFill}
        strokeWidth={1}
      />
    </g>
  );
}

interface PageFooterProps {
  palette: ThemeVectorPalette;
  contentX: number;
  contentW: number;
  centerX: number;
  footerY: number;
  leftText: string;
  pageNumber: number;
  pageCount: number;
  showFreeWatermark: boolean;
}

function PageFooter({
  palette,
  contentX,
  contentW,
  centerX,
  footerY,
  leftText,
  pageNumber,
  pageCount,
  showFreeWatermark,
}: PageFooterProps) {
  return (
    <g>
      <line
        x1={contentX}
        y1={footerY - 12}
        x2={contentX + contentW}
        y2={footerY - 12}
        stroke={palette.dividerStroke}
        strokeWidth={0.5}
      />
      <text
        x={contentX}
        y={footerY}
        fill={palette.mutedTextFill}
        fontFamily={palette.metaFont}
        fontSize={7.5}
        dominantBaseline="alphabetic"
      >
        {clampText(leftText, 38)}
      </text>

      {showFreeWatermark ? (
        <text
          x={centerX}
          y={footerY}
          fill="#999999"
          fontFamily={palette.bodyFont}
          fontSize={7.8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}

      <text
        x={contentX + contentW}
        y={footerY}
        fill={palette.headingFill}
        fontFamily={palette.metaFont}
        fontSize={7.5}
        fontWeight={700}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {`Page ${pageNumber} of ${pageCount}`}
      </text>
    </g>
  );
}

interface CheckboxMarkProps {
  x: number;
  y: number;
  size: number;
  showCheckboxes: boolean;
  palette: ThemeVectorPalette;
}

function CheckboxMark({ x, y, size, showCheckboxes, palette }: CheckboxMarkProps) {
  if (showCheckboxes) {
    return (
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx={1.5}
        fill={palette.checkboxFill}
        stroke={palette.checkboxStroke}
        strokeWidth={0.85}
      />
    );
  }
  return (
    <circle
      cx={x + size / 2}
      cy={y + size / 2}
      r={1.7}
      fill={palette.accentColor}
    />
  );
}

export function ScheduleCanvas({
  state,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ScheduleCanvasProps) {
  const palette = THEME_PALETTES[state.themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === state.themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const contentPad = 20;
  const contentX = innerX + contentPad;
  const contentW = innerW - contentPad * 2;
  const centerX = widthPt / 2;
  const footerY = innerY + innerH - 12;
  const footerLimitY = footerY - 22;

  const sheets: SheetKind[] =
    state.scheduleMode === 'both'
      ? ['daily', 'weekly']
      : state.scheduleMode === 'daily'
        ? ['daily']
        : ['weekly'];

  const pageCount = sheets.length;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const displayTitle = state.sheetTitle.trim() || 'Household Helper Schedule';
  const helperLabel = state.helperName.trim() ? `Helper: ${state.helperName.trim()}` : '';
  const householdLabel = state.householdName.trim();
  const hoursLabel = state.workHours.trim() ? `Hours: ${state.workHours.trim()}` : '';
  const weekText = state.weekLabel.trim();

  const dailyMetaLeft = [helperLabel, householdLabel].filter(Boolean).join('  ·  ') || 'Daily Household Routine';
  const dailyMetaRight = hoursLabel || weekText;

  const restDayLabels = WEEKDAYS.filter((day) => state.restDays.includes(day.index)).map(
    (day) => day.short
  );
  const restSummary =
    restDayLabels.length > 0 ? `Rest Day: ${restDayLabels.join(', ')}` : 'All 7 Days Active';
  const weeklyMetaLeft =
    [helperLabel, householdLabel, restSummary].filter(Boolean).join('  ·  ');
  const weeklyMetaRight = weekText || hoursLabel;

  const restDaySet = new Set(state.restDays);
  const headerBottomY =
    state.themeId === 'classic-navy'
      ? innerY + 80
      : palette.headerBandFill
        ? innerY + 74
        : innerY + 72;

  const renderDailyBody = () => {
    const showDailySignOff = state.scheduleMode === 'daily' && state.showSignOff;
    const signOffH = showDailySignOff ? 34 : 0;
    const contactsH = state.showContactsAndNotes ? 86 : 0;
    const careH = state.showCareReminders ? 66 : 0;

    let bottomCursor = footerLimitY;

    let signOffY: number | null = null;
    if (showDailySignOff) {
      signOffY = bottomCursor - signOffH;
      bottomCursor = signOffY - 10;
    }

    let contactsY: number | null = null;
    if (state.showContactsAndNotes) {
      contactsY = bottomCursor - contactsH;
      bottomCursor = contactsY - 10;
    }

    let careY: number | null = null;
    if (state.showCareReminders) {
      careY = bottomCursor - careH;
      bottomCursor = careY - 12;
    }

    const periodsTopY = headerBottomY + 4;
    const periodsBottomY = bottomCursor;
    const periodsTotalH = Math.max(240, periodsBottomY - periodsTopY);
    const periodGap = 10;
    const periodBlockH = (periodsTotalH - periodGap * 2) / 3;

    const colGap = 18;
    const colW = (contentW - colGap) / 2;
    const maxTaskChars = paper.id === 'a4' ? 35 : 37;

    const careCharsPerLine = paper.id === 'a4' ? 88 : 92;
    const careLines = wrapTextLines(
      state.careReminders ||
        'Add allergy alerts, baby nap windows, medication schedules, or pet feeding instructions here.',
      careCharsPerLine,
      3
    );

    const noteCharsPerLine = paper.id === 'a4' ? 43 : 46;
    const noteLines = wrapTextLines(
      state.householdNotes || 'Use this space for daily reminders, grocery notes, or delivery instructions.',
      noteCharsPerLine,
      3
    );

    return (
      <g>
        {/* Morning / Afternoon / Evening Routine Blocks */}
        {PERIOD_ORDER.map((periodId, idx) => {
          const period = state.periods[periodId];
          const blockY = periodsTopY + idx * (periodBlockH + periodGap);
          const headerBarH = 21;
          const bodyTopY = blockY + headerBarH + 8;
          const bodyAvailableH = Math.max(48, periodBlockH - headerBarH - 10);

          const tasks = period.tasks.slice(0, 8);
          const rowCount = Math.max(2, Math.ceil(tasks.length / 2));
          const rowStep = Math.min(24, bodyAvailableH / rowCount);
          const checkSize = 8.5;

          const periodTitle = (period.label.trim() || periodId).toUpperCase();
          const periodTime = period.timeRange.trim();

          return (
            <g key={periodId}>
              {/* Clean period section bar */}
              {state.themeId === 'ink-saver' ? (
                <>
                  <rect
                    x={contentX}
                    y={blockY}
                    width={contentW}
                    height={headerBarH}
                    fill={palette.softBandFill}
                  />
                  <line
                    x1={contentX}
                    y1={blockY + headerBarH}
                    x2={contentX + contentW}
                    y2={blockY + headerBarH}
                    stroke={palette.dividerStroke}
                    strokeWidth={0.6}
                  />
                </>
              ) : (
                <rect
                  x={contentX}
                  y={blockY}
                  width={contentW}
                  height={headerBarH}
                  rx={2}
                  fill={palette.softBandFill}
                />
              )}

              <text
                x={contentX + 8}
                y={blockY + 14}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={9.5}
                fontWeight={700}
                letterSpacing={0.8}
                dominantBaseline="alphabetic"
              >
                {periodTitle}
              </text>

              {periodTime ? (
                <text
                  x={contentX + contentW - 8}
                  y={blockY + 14}
                  fill={palette.mutedTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={8.5}
                  fontWeight={400}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  {clampText(periodTime, 28)}
                </text>
              ) : null}

              {/* 2-Column Task Checklist */}
              {tasks.length > 0 ? (
                tasks.map((taskText, taskIdx) => {
                  const col = taskIdx % 2;
                  const row = Math.floor(taskIdx / 2);
                  const tx = contentX + 6 + col * (colW + colGap);
                  const ty = bodyTopY + row * rowStep;
                  return (
                    <g key={`${periodId}-${taskIdx}`}>
                      <CheckboxMark
                        x={tx}
                        y={ty + 2}
                        size={checkSize}
                        showCheckboxes={state.showCheckboxes}
                        palette={palette}
                      />
                      <text
                        x={tx + checkSize + 7}
                        y={ty + 9.5}
                        fill={palette.bodyFill}
                        fontFamily={palette.bodyFont}
                        fontSize={9.2}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        {clampText(taskText, maxTaskChars)}
                      </text>
                      <line
                        x1={tx + checkSize + 7}
                        y1={ty + rowStep - 4}
                        x2={tx + colW - 6}
                        y2={ty + rowStep - 4}
                        stroke={palette.dividerStroke}
                        strokeWidth={0.35}
                      />
                    </g>
                  );
                })
              ) : (
                /* Write-in fallback lines when user clears all tasks in a period */
                [0, 1].map((row) => {
                  const ty = bodyTopY + row * Math.min(24, bodyAvailableH / 2);
                  return (
                    <g key={`${periodId}-blank-${row}`}>
                      {[0, 1].map((col) => {
                        const tx = contentX + 6 + col * (colW + colGap);
                        return (
                          <g key={`${periodId}-blank-${row}-${col}`}>
                            <CheckboxMark
                              x={tx}
                              y={ty + 2}
                              size={checkSize}
                              showCheckboxes={state.showCheckboxes}
                              palette={palette}
                            />
                            <line
                              x1={tx + checkSize + 7}
                              y1={ty + 10.5}
                              x2={tx + colW - 6}
                              y2={ty + 10.5}
                              stroke={palette.dividerStroke}
                              strokeWidth={0.6}
                              strokeDasharray="2 2"
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })
              )}
            </g>
          );
        })}

        {/* Special Care Reminders (Kids / Seniors / Pets) */}
        {careY !== null ? (
          <g>
            <rect
              x={contentX}
              y={careY}
              width={contentW}
              height={careH}
              rx={2}
              fill={state.themeId === 'ink-saver' ? '#FFFFFF' : palette.softBandFill}
              stroke={palette.dividerStroke}
              strokeWidth={0.7}
            />
            <text
              x={contentX + 10}
              y={careY + 15}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={8.5}
              fontWeight={700}
              letterSpacing={0.7}
              dominantBaseline="alphabetic"
            >
              SPECIAL CARE REMINDERS  (KIDS · SENIORS · PETS)
            </text>
            {careLines.map((line, lineIdx) => (
              <text
                key={`care-${lineIdx}`}
                x={contentX + 10}
                y={careY + 30 + lineIdx * 13}
                fill={palette.bodyFill}
                fontFamily={palette.bodyFont}
                fontSize={8.8}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>
        ) : null}

        {/* Emergency Contacts & Household Notes */}
        {contactsY !== null ? (
          <g>
            <line
              x1={contentX}
              y1={contactsY}
              x2={contentX + contentW}
              y2={contactsY}
              stroke={palette.dividerStroke}
              strokeWidth={0.7}
            />

            {/* Left Column: Emergency Contacts */}
            <text
              x={contentX}
              y={contactsY + 15}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={8.5}
              fontWeight={700}
              letterSpacing={0.7}
              dominantBaseline="alphabetic"
            >
              EMERGENCY CONTACTS
            </text>

            <text
              x={contentX}
              y={contactsY + 32}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={8}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {clampText(state.primaryContactLabel || 'Primary Contact', 28)}
            </text>
            <text
              x={contentX}
              y={contactsY + 44}
              fill={palette.bodyFill}
              fontFamily={palette.bodyFont}
              fontSize={9}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {clampText(state.primaryContactValue || '___________________________', 40)}
            </text>

            <text
              x={contentX}
              y={contactsY + 62}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={8}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {clampText(state.secondaryContactLabel || 'Emergency / Clinic', 28)}
            </text>
            <text
              x={contentX}
              y={contactsY + 74}
              fill={palette.bodyFill}
              fontFamily={palette.bodyFont}
              fontSize={9}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {clampText(state.secondaryContactValue || '___________________________', 40)}
            </text>

            {/* Subtle vertical center divider */}
            <line
              x1={contentX + contentW * 0.48}
              y1={contactsY + 8}
              x2={contentX + contentW * 0.48}
              y2={contactsY + contactsH - 4}
              stroke={palette.dividerStroke}
              strokeWidth={0.5}
            />

            {/* Right Column: Household Notes */}
            <text
              x={contentX + contentW * 0.51}
              y={contactsY + 15}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={8.5}
              fontWeight={700}
              letterSpacing={0.7}
              dominantBaseline="alphabetic"
            >
              HOUSEHOLD NOTES
            </text>
            {noteLines.map((line, idx) => (
              <text
                key={`note-${idx}`}
                x={contentX + contentW * 0.51}
                y={contactsY + 32 + idx * 14}
                fill={palette.bodyFill}
                fontFamily={palette.bodyFont}
                fontSize={8.8}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
            {noteLines.length < 3 ? (
              <line
                x1={contentX + contentW * 0.51}
                y1={contactsY + 74}
                x2={contentX + contentW}
                y2={contactsY + 74}
                stroke={palette.dividerStroke}
                strokeWidth={0.5}
                strokeDasharray="2 2"
              />
            ) : null}
          </g>
        ) : null}

        {/* Optional Daily-Only Sign-Off Strip */}
        {signOffY !== null ? (
          <g>
            <line
              x1={contentX}
              y1={signOffY + 22}
              x2={contentX + contentW * 0.36}
              y2={signOffY + 22}
              stroke={palette.dividerStroke}
              strokeWidth={0.8}
            />
            <text
              x={contentX}
              y={signOffY + 32}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              dominantBaseline="alphabetic"
            >
              Helper Signature
            </text>

            <line
              x1={contentX + contentW * 0.42}
              y1={signOffY + 22}
              x2={contentX + contentW * 0.78}
              y2={signOffY + 22}
              stroke={palette.dividerStroke}
              strokeWidth={0.8}
            />
            <text
              x={contentX + contentW * 0.42}
              y={signOffY + 32}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              dominantBaseline="alphabetic"
            >
              Employer Signature
            </text>

            <line
              x1={contentX + contentW * 0.83}
              y1={signOffY + 22}
              x2={contentX + contentW}
              y2={signOffY + 22}
              stroke={palette.dividerStroke}
              strokeWidth={0.8}
            />
            <text
              x={contentX + contentW * 0.83}
              y={signOffY + 32}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              dominantBaseline="alphabetic"
            >
              Date
            </text>
          </g>
        ) : null}
      </g>
    );
  };

  const renderWeeklyBody = () => {
    const showWeeklySignOff = state.showSignOff;
    const showCompactContacts =
      state.scheduleMode === 'weekly' && state.showContactsAndNotes;

    const deepCleanItems = state.deepCleanTasks.slice(0, 8);
    const deepCleanRows = Math.max(2, Math.ceil(deepCleanItems.length / 2));
    const deepCleanH = state.showDeepClean ? 28 + deepCleanRows * 22 + 8 : 0;
    const signOffH = showWeeklySignOff ? 40 : 0;
    const compactContactsH = showCompactContacts ? 46 : 0;

    let bottomCursor = footerLimitY;

    let signOffY: number | null = null;
    if (showWeeklySignOff) {
      signOffY = bottomCursor - signOffH;
      bottomCursor = signOffY - 12;
    }

    let compactContactsY: number | null = null;
    if (showCompactContacts) {
      compactContactsY = bottomCursor - compactContactsH;
      bottomCursor = compactContactsY - 12;
    }

    let deepCleanY: number | null = null;
    if (state.showDeepClean) {
      deepCleanY = bottomCursor - deepCleanH;
      bottomCursor = deepCleanY - 16;
    }

    const gridTopY = headerBottomY + 6;
    const gridMaxH = Math.max(200, bottomCursor - gridTopY);
    const gridHeaderH = 26;

    const weeklyTasks =
      state.weeklyTasks.length > 0
        ? state.weeklyTasks.slice(0, 10)
        : ['Daily meal prep & cooking', 'Kitchen clean-up', 'Laundry & folding', 'General tidying'];

    // Include up to 2 blank write-in rows if user has 8 or fewer tasks so the sheet feels roomy & useful
    const blankExtraRows = weeklyTasks.length <= 7 ? 2 : weeklyTasks.length === 8 ? 1 : 0;
    const totalRows = weeklyTasks.length + blankExtraRows;
    const rowH = Math.min(31, Math.max(22, (gridMaxH - gridHeaderH) / totalRows));
    const actualGridBodyH = rowH * totalRows;

    const dayColW = paper.id === 'a4' ? 37 : 39;
    const taskColW = contentW - dayColW * 7;
    const maxWeeklyTaskChars = paper.id === 'a4' ? 35 : 37;
    const checkSize = 9.5;

    const deepColGap = 18;
    const deepColW = (contentW - deepColGap) / 2;
    const maxDeepChars = paper.id === 'a4' ? 30 : 32;

    return (
      <g>
        {/* Weekly Routine 7-Day Grid Header Band */}
        <rect
          x={contentX}
          y={gridTopY}
          width={contentW}
          height={gridHeaderH}
          rx={state.themeId === 'ink-saver' ? 0 : 2}
          fill={palette.softBandFill}
        />
        <line
          x1={contentX}
          y1={gridTopY + gridHeaderH}
          x2={contentX + contentW}
          y2={gridTopY + gridHeaderH}
          stroke={palette.headingFill}
          strokeWidth={0.75}
        />

        <text
          x={contentX + 8}
          y={gridTopY + 16.5}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={8.8}
          fontWeight={700}
          letterSpacing={0.7}
          dominantBaseline="alphabetic"
        >
          WEEKLY CHORE TRACKER
        </text>

        {/* Weekday Column Headers & Rest Day Column Shading */}
        {WEEKDAYS.map((day, idx) => {
          const colX = contentX + taskColW + idx * dayColW;
          const colCenterX = colX + dayColW / 2;
          const isRest = restDaySet.has(day.index);

          return (
            <g key={day.short}>
              {isRest ? (
                <rect
                  x={colX + 1}
                  y={gridTopY + gridHeaderH + 0.5}
                  width={dayColW - 2}
                  height={actualGridBodyH - 1}
                  fill={palette.restColFill}
                />
              ) : null}

              <text
                x={colCenterX}
                y={isRest ? gridTopY + 13 : gridTopY + 16.5}
                fill={isRest ? palette.restTextFill : palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={8.8}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {day.short}
              </text>

              {isRest ? (
                <text
                  x={colCenterX}
                  y={gridTopY + 22}
                  fill={palette.restTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={6.2}
                  fontWeight={700}
                  letterSpacing={0.6}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  REST
                </text>
              ) : null}
            </g>
          );
        })}

        {/* Weekly Task Rows */}
        {Array.from({ length: totalRows }, (_, rowIdx) => {
          const rowY = gridTopY + gridHeaderH + rowIdx * rowH;
          const taskText = weeklyTasks[rowIdx] ?? '';
          const textBaselineY = rowY + rowH / 2 + 3.2;

          return (
            <g key={`wk-row-${rowIdx}`}>
              {taskText ? (
                <text
                  x={contentX + 8}
                  y={textBaselineY}
                  fill={palette.bodyFill}
                  fontFamily={palette.bodyFont}
                  fontSize={9.2}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {clampText(taskText, maxWeeklyTaskChars)}
                </text>
              ) : (
                <line
                  x1={contentX + 8}
                  y1={rowY + rowH / 2 + 3}
                  x2={contentX + taskColW - 14}
                  y2={rowY + rowH / 2 + 3}
                  stroke={palette.dividerStroke}
                  strokeWidth={0.5}
                  strokeDasharray="2 2"
                />
              )}

              {/* Checkboxes across active workdays */}
              {WEEKDAYS.map((day, dIdx) => {
                if (restDaySet.has(day.index)) {
                  return null;
                }
                const colX = contentX + taskColW + dIdx * dayColW;
                const boxX = colX + (dayColW - checkSize) / 2;
                const boxY = rowY + (rowH - checkSize) / 2;
                return (
                  <CheckboxMark
                    key={`wk-${rowIdx}-${day.short}`}
                    x={boxX}
                    y={boxY}
                    size={checkSize}
                    showCheckboxes={state.showCheckboxes}
                    palette={palette}
                  />
                );
              })}

              {/* Clean horizontal row hairline */}
              <line
                x1={contentX}
                y1={rowY + rowH}
                x2={contentX + contentW}
                y2={rowY + rowH}
                stroke={palette.dividerStroke}
                strokeWidth={0.55}
              />
            </g>
          );
        })}

        {/* Centered REST label inside each Rest Day column */}
        {WEEKDAYS.map((day, idx) => {
          if (!restDaySet.has(day.index)) {
            return null;
          }
          const colX = contentX + taskColW + idx * dayColW;
          const colCenterX = colX + dayColW / 2;
          const colMidY = gridTopY + gridHeaderH + actualGridBodyH / 2;
          return (
            <g key={`rest-label-${day.short}`}>
              <rect
                x={colX + 4}
                y={colMidY - 12}
                width={dayColW - 8}
                height={22}
                rx={2}
                fill={palette.pageFill}
                stroke={palette.dividerStroke}
                strokeWidth={0.5}
              />
              <text
                x={colCenterX}
                y={colMidY + 2}
                fill={palette.restTextFill}
                fontFamily={palette.metaFont}
                fontSize={7.2}
                fontWeight={700}
                letterSpacing={0.6}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                OFF
              </text>
            </g>
          );
        })}

        {/* Weekly Deep-Clean Rotation Section */}
        {deepCleanY !== null ? (
          <g>
            <rect
              x={contentX}
              y={deepCleanY}
              width={contentW}
              height={21}
              rx={state.themeId === 'ink-saver' ? 0 : 2}
              fill={palette.softBandFill}
            />
            {state.themeId === 'ink-saver' ? (
              <line
                x1={contentX}
                y1={deepCleanY + 21}
                x2={contentX + contentW}
                y2={deepCleanY + 21}
                stroke={palette.dividerStroke}
                strokeWidth={0.6}
              />
            ) : null}
            <text
              x={contentX + 8}
              y={deepCleanY + 14}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={9}
              fontWeight={700}
              letterSpacing={0.7}
              dominantBaseline="alphabetic"
            >
              WEEKLY DEEP-CLEAN ROTATION
            </text>
            <text
              x={contentX + contentW - 8}
              y={deepCleanY + 14}
              fill={palette.mutedTextFill}
              fontFamily={palette.metaFont}
              fontSize={8}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              Assigned Day &amp; Check-Off
            </text>

            {deepCleanItems.length > 0 ? (
              deepCleanItems.map((item, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const ix = contentX + 6 + col * (deepColW + deepColGap);
                const iy = deepCleanY + 30 + row * 22;
                return (
                  <g key={item.id}>
                    <CheckboxMark
                      x={ix}
                      y={iy + 1}
                      size={8.5}
                      showCheckboxes={state.showCheckboxes}
                      palette={palette}
                    />
                    <text
                      x={ix + 15.5}
                      y={iy + 8.5}
                      fill={palette.bodyFill}
                      fontFamily={palette.bodyFont}
                      fontSize={9}
                      fontWeight={400}
                      dominantBaseline="alphabetic"
                    >
                      {clampText(item.task, maxDeepChars)}
                    </text>
                    <text
                      x={ix + deepColW - 6}
                      y={iy + 8.5}
                      fill={palette.accentColor}
                      fontFamily={palette.metaFont}
                      fontSize={8}
                      fontWeight={700}
                      textAnchor="end"
                      dominantBaseline="alphabetic"
                    >
                      {item.day.toUpperCase()}
                    </text>
                    <line
                      x1={ix + 15.5}
                      y1={iy + 15}
                      x2={ix + deepColW - 6}
                      y2={iy + 15}
                      stroke={palette.dividerStroke}
                      strokeWidth={0.35}
                    />
                  </g>
                );
              })
            ) : (
              [0, 1].map((row) => (
                <line
                  key={`dc-blank-${row}`}
                  x1={contentX + 8}
                  y1={deepCleanY + 40 + row * 22}
                  x2={contentX + contentW - 8}
                  y2={deepCleanY + 40 + row * 22}
                  stroke={palette.dividerStroke}
                  strokeWidth={0.5}
                  strokeDasharray="2 2"
                />
              ))
            )}
          </g>
        ) : null}

        {/* Compact Emergency Contacts Strip (Weekly-Only mode when Contacts enabled) */}
        {compactContactsY !== null ? (
          <g>
            <line
              x1={contentX}
              y1={compactContactsY}
              x2={contentX + contentW}
              y2={compactContactsY}
              stroke={palette.dividerStroke}
              strokeWidth={0.6}
            />
            <text
              x={contentX}
              y={compactContactsY + 14}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={8.2}
              fontWeight={700}
              letterSpacing={0.7}
              dominantBaseline="alphabetic"
            >
              EMERGENCY CONTACTS &amp; CARE NOTES
            </text>
            <text
              x={contentX}
              y={compactContactsY + 28}
              fill={palette.bodyFill}
              fontFamily={palette.bodyFont}
              fontSize={8.5}
              dominantBaseline="alphabetic"
            >
              {clampText(
                `${state.primaryContactLabel}: ${state.primaryContactValue}  ·  ${state.secondaryContactLabel}: ${state.secondaryContactValue}`,
                92
              )}
            </text>
            {state.showCareReminders && state.careReminders.trim() ? (
              <text
                x={contentX}
                y={compactContactsY + 41}
                fill={palette.mutedTextFill}
                fontFamily={palette.bodyFont}
                fontSize={8.2}
                dominantBaseline="alphabetic"
              >
                {clampText(state.careReminders, 96)}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* Weekly Employer / Helper Sign-Off Strip */}
        {signOffY !== null ? (
          <g>
            <line
              x1={contentX}
              y1={signOffY}
              x2={contentX + contentW}
              y2={signOffY}
              stroke={palette.dividerStroke}
              strokeWidth={0.6}
            />
            <text
              x={contentX}
              y={signOffY + 13}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={8}
              fontWeight={700}
              letterSpacing={0.7}
              dominantBaseline="alphabetic"
            >
              WEEKLY REVIEW &amp; SIGN-OFF
            </text>

            <line
              x1={contentX}
              y1={signOffY + 29}
              x2={contentX + contentW * 0.36}
              y2={signOffY + 29}
              stroke={palette.dividerStroke}
              strokeWidth={0.85}
            />
            <text
              x={contentX}
              y={signOffY + 39}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              dominantBaseline="alphabetic"
            >
              Helper Signature
            </text>

            <line
              x1={contentX + contentW * 0.42}
              y1={signOffY + 29}
              x2={contentX + contentW * 0.78}
              y2={signOffY + 29}
              stroke={palette.dividerStroke}
              strokeWidth={0.85}
            />
            <text
              x={contentX + contentW * 0.42}
              y={signOffY + 39}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              dominantBaseline="alphabetic"
            >
              Employer Signature
            </text>

            <line
              x1={contentX + contentW * 0.83}
              y1={signOffY + 29}
              x2={contentX + contentW}
              y2={signOffY + 29}
              stroke={palette.dividerStroke}
              strokeWidth={0.85}
            />
            <text
              x={contentX + contentW * 0.83}
              y={signOffY + 39}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              dominantBaseline="alphabetic"
            >
              Week Ending
            </text>
          </g>
        ) : null}
      </g>
    );
  };

  return (
    <>
      {sheets.map((sheetKind, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const isDaily = sheetKind === 'daily';
        const kicker = isDaily ? 'DAILY ROUTINE' : 'WEEKLY SCHEDULE';
        const metaLeft = isDaily ? dailyMetaLeft : weeklyMetaLeft;
        const metaRight = isDaily ? dailyMetaRight : weeklyMetaRight;
        const footerLeft =
          householdLabel || `${paper.shortLabel} (${widthPt} × ${heightPt} pt)`;

        return (
          <div
            key={`${paper.id}-${sheetKind}-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} - ${isDaily ? 'Daily Routine' : 'Weekly Schedule'} (Page ${pageNumber} of ${pageCount})`}
            >
              {/* Full-bleed flat sheet background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Safe margin border (36 pt inset on all sides) */}
              <rect
                x={innerX}
                y={innerY}
                width={innerW}
                height={innerH}
                fill="none"
                stroke={palette.frameStroke}
                strokeWidth={palette.frameWidth}
              />

              {/* Classic Navy subtle inner double-rule frame */}
              {palette.innerFrameStroke ? (
                <rect
                  x={innerX + 4}
                  y={innerY + 4}
                  width={innerW - 8}
                  height={innerH - 8}
                  fill="none"
                  stroke={palette.innerFrameStroke}
                  strokeWidth={0.55}
                />
              ) : null}

              {/* Page Header */}
              <PageHeader
                themeId={state.themeId}
                palette={palette}
                innerX={innerX}
                innerY={innerY}
                innerW={innerW}
                contentX={contentX}
                contentW={contentW}
                centerX={centerX}
                title={displayTitle}
                kicker={kicker}
                metaLeft={metaLeft}
                metaRight={metaRight}
              />

              {/* Page Body */}
              {isDaily ? renderDailyBody() : renderWeeklyBody()}

              {/* Footer Metadata & Free-Tier Centered Watermark */}
              <PageFooter
                palette={palette}
                contentX={contentX}
                contentW={contentW}
                centerX={centerX}
                footerY={footerY}
                leftText={footerLeft}
                pageNumber={pageNumber}
                pageCount={pageCount}
                showFreeWatermark={showFreeWatermark}
              />
            </svg>
          </div>
        );
      })}
    </>
  );
}
