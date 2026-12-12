import { ref } from 'vue'
import { call } from 'frappe-ui'

// Whose meetings the calendar opens on, from the site's CloudTrade Meetings settings:
// see_all = everyone's meetings; people = me plus anyone whose calendar I manage.
// Sites without that app keep the stock behaviour (only my own meetings).
export const calendarScope = ref({ see_all: false, people: [] })

let loading = null
export function loadCalendarScope() {
  if (!loading) {
    loading = call('cloudtrade_meetings.calendar_access.get_calendar_scope')
      .then((r) => {
        if (r) calendarScope.value = { see_all: !!r.see_all, people: r.people || [] }
        return calendarScope.value
      })
      .catch(() => calendarScope.value)
  }
  return loading
}

// Can this user edit a meeting owned by `owner`?
export function canManageMeetingOf(owner, user) {
  if (!owner || owner === user) return true
  const s = calendarScope.value
  return !!(s.see_all || s.people?.includes(owner))
}
