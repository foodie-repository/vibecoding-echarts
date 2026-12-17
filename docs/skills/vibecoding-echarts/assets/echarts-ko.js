/*! 바이브코딩 ECharts 한국어 기본 설정 (echarts-ko.js). Apache ECharts 6과 함께 쓴다.
 * MIT License, foodie-repository. https://github.com/foodie-repository/vibecoding-echarts
 */
(function (global) {
  'use strict';
  const FONT = "Pretendard, 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', system-ui, sans-serif";
  const COLORS = ['#2f6f5e', '#d08a4f', '#5b7fb5', '#9a6fae', '#7f9c3e', '#c05f73'];
  const ACCENT = '#c4562c';
  const MUTED = '#c3ccc6';
  const SAVE_IMAGE = {type: 'png', pixelRatio: 2};

  const koreanTheme = {
    color: COLORS,
    textStyle: {fontFamily: FONT},
    title: {textStyle: {fontFamily: FONT}},
    legend: {textStyle: {fontFamily: FONT}},
    tooltip: {textStyle: {fontFamily: FONT}},
  };

  const comma = (value, digits = 20) => value.toLocaleString('ko-KR', {maximumFractionDigits: digits});

  function formatNumber(value) {
    return comma(value);
  }

  const UNITS = [['억', 1e8], ['만', 1e4]];

  function formatAxisLabels(ticks) {
    const plain = {unit: '', labels: ticks.map(t => comma(t))};
    const most = size => ticks.filter(t => Math.abs(t) >= size).length > ticks.length / 2;
    const found = UNITS.find(([, size]) => most(size));
    if (!found) return plain;
    const [unit, size] = found;
    const scaled = ticks.map(t => Math.round((t / size) * 10) / 10);
    const labels = ticks.map((t, i) => (t === 0 ? '0' : comma(scaled[i], 1) + unit));
    const seen = new Map();
    for (let i = 0; i < ticks.length; i++) {
      if (ticks[i] !== 0 && scaled[i] === 0) return plain;
      if (seen.has(labels[i]) && seen.get(labels[i]) !== ticks[i]) return plain;
      seen.set(labels[i], ticks[i]);
    }
    return {unit, labels};
  }

  const pad = n => String(n).padStart(2, '0');

  function formatDate(date, kind = 'day') {
    let y, m, d;
    if (typeof date === 'string') [y, m, d] = date.split('-').map(Number);
    else [y, m, d] = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
    if (kind === 'year') return y + '년';
    if (kind === 'month') return y + '-' + pad(m);
    if (kind === 'monthLong') return y + '년 ' + m + '월';
    return y + '년 ' + m + '월 ' + d + '일';
  }

  function niceTicks(min, max, count = 5) {
    if (max === min) return [min, min + 1];
    const raw = (max - min) / count;
    const mag = 10 ** Math.floor(Math.log10(raw));
    const norm = raw / mag;
    const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
    const start = Math.floor(min / step);
    const end = Math.ceil(max / step);
    return Array.from({length: end - start + 1}, (_, i) => Math.round((start + i) * step * 1e6) / 1e6);
  }

  function koreanValueAxis(values, {startAtZero = true} = {}) {
    const finite = values.filter(v => Number.isFinite(v));
    const low = startAtZero ? Math.min(0, ...finite) : Math.min(...finite);
    const ticks = niceTicks(low, Math.max(...finite));
    const {labels} = formatAxisLabels(ticks);
    const byValue = new Map(ticks.map((t, i) => [t, labels[i]]));
    return {
      type: 'value',
      min: ticks[0],
      max: ticks.at(-1),
      interval: ticks[1] - ticks[0],
      axisLabel: {formatter: v => byValue.get(v) ?? formatNumber(v)},
    };
  }

  global.VibecodingKo = {theme: koreanTheme, FONT, COLORS, ACCENT, MUTED, SAVE_IMAGE, formatNumber, formatAxisLabels, formatDate, niceTicks, koreanValueAxis};
  if (global.echarts && typeof global.echarts.registerTheme === 'function') global.echarts.registerTheme('vibecoding-ko', koreanTheme);
})(typeof window !== 'undefined' ? window : globalThis);
