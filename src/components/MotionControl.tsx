import { useI18n } from '../i18n/I18nProvider'
import { usePrefs, type MotionPreference } from '../theme/PrefsProvider'

export function MotionControl() {
  const { t } = useI18n()
  const { motion, setMotion } = usePrefs()
  return (
    <label className="motion-control">
      <span>{t('motion')}</span>
      <select value={motion} onChange={event => setMotion(event.target.value as MotionPreference)}>
        <option value="auto">{t('motion_auto')}</option>
        <option value="reduced">{t('motion_reduced')}</option>
        <option value="full">{t('motion_full')}</option>
      </select>
    </label>
  )
}
