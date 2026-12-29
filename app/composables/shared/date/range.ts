import { newYearRange } from '~/utils/date'
import { NEW_YEAR_RANGE_STATE_KEY } from '~/constants/state'

export function useSharedDateRange() {
  const isNewYearRange = useState(NEW_YEAR_RANGE_STATE_KEY, () => newYearRange(new Date))

  return {
    isNewYearRange
  }
}
