// Project front-page screenshots served as static files (lazy-loaded, not in JS bundle)
const B = import.meta.env.BASE_URL
const PREVIEWS = {
  'Sahulat سہولت': B + 'previews/sahulat.jpg',
  'Mustaqim Air Services': B + 'previews/mustaqim-air-services.jpg',
  'Smart Ledger': B + 'previews/smart-ledger.jpg',
  'Bilal Field Support': B + 'previews/bilal-field-support.jpg',
  'Kygnus PK': B + 'previews/kygnus-pk.jpg',
  'HealthPredict AI': B + 'previews/healthpredict-ai.jpg',
  'School Management System': B + 'previews/school-management-system.jpg',
}
export default PREVIEWS
