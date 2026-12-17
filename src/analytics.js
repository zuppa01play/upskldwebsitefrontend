// src/analytics.js
const PARAMS = ['cta_location', 'lead_type', 'course_id', 'course_name'];

export function track(eventName, params = {}) {
  window.dataLayer = window.dataLayer || [];
  const payload = { event: eventName };
  // Reset every parameter, so a value from an earlier event can't carry into this one
  PARAMS.forEach(k => { payload[k] = params[k]; });
  window.dataLayer.push(payload);
}
