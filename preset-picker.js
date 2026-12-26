import { t } from './i18n.js'
import { icon } from './icons.js'
import { data } from './common.js'
import { isPreset, presets } from './data/presets.js'

export function presetPicker(id, value) {
  const fallback = isPreset(data.preset) ? presets[data.preset][0] : t('无', 'Off')
  const selection = isPreset(value) || value === 'none' ? value : 'default'
  const labels = {
    default: t('默认 · ', 'Default · ') + fallback,
    none: t('本次不用', 'Off for this task'),
    ...Object.fromEntries(Object.entries(presets).map(([key, [title]]) => [key, title])),
  }
  return `<label class="preset-picker">${icon('tune',16)}${t('行为预设','Agent preset')}
    <span><select id="${id}" aria-label="${t('Agent 行为预设','Agent preset')}">
      ${Object.entries(labels).map(([key, text]) => `<option value="${key}" ${key === selection ? 'selected' : ''}>${text}</option>`).join('')}
    </select>${icon('down',14)}</span></label>`
}
