// Public research snapshot only. No customer records, private quotes, or credentials.
export const SEEDS_CHECKED = '2026-12-27';
export const CONTRACT_KINDS = ['Public bid', 'Subcontract lead', 'Vendor intake'];
export const CONTRACT_CATEGORIES = ['Mowing / grounds', 'Landscape restoration', 'Snow / ice', 'Property maintenance', 'Hardscape / grading', 'Other'];
export const SOURCE_STATES = ['Open per source', 'Verify with buyer', 'Intake only', 'Closed per source'];
export const STAGES = ['New', 'Reviewing', 'Pursuing', 'Submitted', 'Won', 'Declined'];
const common = { checkedAt: SEEDS_CHECKED, stage: 'New' };
export const SEED_CONTRACTS = [
  { ...common, id:'akron-mowing-261307', title:'2027 mowing & lot clearing', buyer:'City of Akron', town:'Akron · Summit', kind:'Public bid', category:'Mowing / grounds', sourceState:'Open per source', deadline:'2026-12-28T10:00:00-05:00', source:'https://akronohio.bonfirehub.com/opportunities/261307', scope:'Mowing, trimming, photos and clearing vacant parcels; scattered stops; capacity of 25 parcels/week is not guaranteed.', economics:'Reported $30 small-lot rate pending official revised bid documents. Confirm rates, workload, disposal and unpaid revisits before pricing.', nextStep:'Check the revised rate sheet and compare elapsed crew time including travel, photos and clearing. Do not treat capacity as awarded work.' },
  { ...common, id:'fryburg-cemetery', title:'Fryburg Cemetery mowing', buyer:'Cemetery bid notice', town:'Holmes County', kind:'Public bid', category:'Mowing / grounds', sourceState:'Verify with buyer', deadline:'2027-01-08', source:'https://www.noticeregistry.com/ohio/notice/bid-notice-millersburg-352627', scope:'Cemetery mowing and related maintenance per public notice; detailed scope, acreage and exact close time unverified.', economics:'No verified compensation or acreage. Consider travel from Uniontown/Hartville.', nextStep:'Obtain official scope, site map, required bid format and exact deadline before estimating.' },
  { ...common, id:'akron-restoration-267002', title:'2027 lead service line replacement · Part 1', buyer:'City of Akron / potential civil primes', town:'Akron · Summit', kind:'Subcontract lead', category:'Landscape restoration', sourceState:'Open per source', deadline:'2027-01-12T11:00:00-05:00', questionDeadline:'2027-01-05T11:00:00-05:00', source:'https://akronohio.bonfirehub.com/opportunities/267002', scope:'Lawn and site restoration after water-line work. Approximately 2,000 locations across the two packages, not guaranteed subcontract volume. Full bid documents require vendor login.', economics:'Obtain item quantities, restoration specifications, site batching and payment terms from a prospective prime. No confirmed subcontract price.', nextStep:'Ask verified plan takers about restoration scope, quote cutoff, prevailing wage and certified Local SBE requirements; do not claim certification.' },
  { ...common, id:'akron-restoration-267013', title:'2027 lead service line replacement · Part 2', buyer:'City of Akron / potential civil primes', town:'Akron · Summit', kind:'Subcontract lead', category:'Landscape restoration', sourceState:'Open per source', deadline:'2027-01-14T11:00:00-05:00', questionDeadline:'2027-01-05T11:00:00-05:00', source:'https://akronohio.bonfirehub.com/opportunities/267013', scope:'Lawn and site restoration; Part 2 of the 2027 program. The approximately 2,000 locations are split between both packages. Not a confirmed subcontract solicitation.', economics:'No verified subcontract compensation. Obtain scope and estimator cutoff.', nextStep:'Confirm the exact turf line item, responsibility for establishment/rework, available batches, insurance and wage requirements.' },
  { ...common, id:'schill-snow', title:'Schill snow subcontractor intake', buyer:'Schill Grounds Management', town:'Twinsburg / Strongsville', kind:'Vendor intake', category:'Snow / ice', sourceState:'Intake only', source:'https://schilllandscaping.com/snow-removal-subs', deadline:'', scope:'Snow subcontractor intake; actual routes, rates and availability require confirmation.', economics:'No guarantee of work or rates.', nextStep:'Review requirements and ask for route radius and compensation before committing.' },
  { ...common, id:'barnett-vendor', title:'HOA / condo vendor registration', buyer:'Barnett Management', town:'Northeast Ohio', kind:'Vendor intake', category:'Property maintenance', sourceState:'Intake only', source:'https://www.barnettmanagement.com/contact/vendor-registration-208.html', deadline:'', scope:'Property manager vendor intake, not an awarded contract or verified open request.', economics:'Not published.', nextStep:'Review insurance and available scopes; submit only after owner approval.' },
  { ...common, id:'genstone-vendor', title:'Field services vendor application', buyer:'Genstone Field Services', town:'Canal Fulton', kind:'Vendor intake', category:'Property maintenance', sourceState:'Intake only', source:'https://www.genstonefieldservices.com/vendor-application', deadline:'', scope:'General vendor prospect; verify actual local service needs.', economics:'No guaranteed volume or rates.', nextStep:'Qualify geography, invoice terms and service requirements.' },
  { ...common, id:'pikus-vendor', title:'Local property management prospect', buyer:'Pikus Real Estate', town:'North Canton', kind:'Vendor intake', category:'Property maintenance', sourceState:'Intake only', source:'https://www.pikusrealestate.com/contact-us', deadline:'', scope:'Potential commercial property maintenance buyer. Contact page only; no confirmed intake or active bid.', economics:'Not published.', nextStep:'Confirm vendor onboarding and current property needs before pursuing.' }
];
export const PRIME_CONTACTS = [
  { company:'Clell Construction', name:'Jeff Smith', town:'Hartville', phone:'330-592-3268', email:'jeff@clellconstruction.com', source:'https://akronohio.bonfirehub.com/opportunities/267002', note:'Verified public plan taker for both Akron 2027 packages. Apparent low bidder for comparable Part 1 in 2026. Not confirmed 2027 bidder or subcontract buyer.' },
  { company:'Mayes & Sons Plumbing', name:'Don Watkins', town:'Garrettsville', phone:'330-527-4395', email:'don.watkins@mayesandsonsplumbing.com', source:'https://akronohio.bonfirehub.com/opportunities/267013', note:'Verified public plan taker for both Akron 2027 packages. Not a confirmed bidder or subcontract buyer.' }
];
export const SOURCES = [
  ['City of Akron Euna / Bonfire','https://akronohio.bonfirehub.com/portal','Official solicitations and addenda'],
  ['Summit County Purchasing','https://co.summitoh.net/departments/Purchasing.html','County bid notices'],
  ['Portage County bids','https://www.portagecounty-oh.gov/internal-services/pages/bids-rfps-rfqs','Official bid notices'],
  ['OhioBuys','https://ohiobuys.ohio.gov/','State purchasing'],
  ['Akron housing procurement','https://www.akronhousing.gov/work-with-us/bids-rfps/','Grounds and recurring contracts'],
  ['Stark housing procurement','https://www.starkmha.org/departments/procurement/','Grounds and recurring contracts'],
  ['Portage housing opportunities','https://portagehousing.org/bidding-opportunities/','Grounds and recurring contracts'],
  ['Cleveland Metroparks bids','https://www.clevelandmetroparks.com/about/cleveland-metroparks-organization/finance-reports/purchasing-bid-information/open-bids','Regional work'],
  ['Akron Local SBE program','https://www.akronohio.gov/business/doing_business_in_akron/local_and_small_business_enterprise_participation.php','Certification requirements; status not assumed']
];
const text = (value, limit, name, required = false) => {
  if (typeof value !== 'string' && value != null) throw Error(name + ' must be text.');
  const v = String(value ?? '').trim();
  if (v.length > limit || (required && !v)) throw Error(name + (required ? ' is required and must be ' : ' must be ') + 'at most ' + limit + ' characters.');
  return v;
};
export function sourceURL(value) {
  const v = text(value, 1000, 'Source URL', true);
  let url; try { url = new URL(v); } catch { throw Error('Enter a valid HTTPS source URL.'); }
  if (url.protocol !== 'https:' || url.username || url.password) throw Error('Use a public HTTPS URL without credentials.');
  return url.href;
}
function dateOnly(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  return Number.isFinite(d.valueOf()) && d.toISOString().slice(0,10) === value;
}
function deadlineValue(value) {
  const v = text(value, 40, 'Deadline');
  if (!v || dateOnly(v)) return v;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/.test(v) ||
      !dateOnly(v.slice(0,10)) || !Number.isFinite(Date.parse(v))) {
    throw Error('Deadline must be YYYY-MM-DD or ISO date/time with timezone (e.g. 2027-01-12T11:00:00-05:00).');
  }
  const [,hours,minutes,seconds] = v.match(/T(\d{2}):(\d{2})(?::(\d{2}))?/);
  if (+hours > 23 || +minutes > 59 || +(seconds || 0) > 59) throw Error('Invalid deadline time.');
  return v;
}
function oneOf(value, all, name) {
  if (!all.includes(value)) throw Error('Invalid ' + name + '.');
  return value;
}
export function normalizeContract(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw Error('Each opportunity must be an object.');
  const checkedAt = text(raw.checkedAt, 10, 'Source checked date', true);
  if (!dateOnly(checkedAt)) throw Error('Enter a valid source checked date.');
  const id = text(raw.id, 100, 'Record ID', true);
  if (!/^[a-z0-9-]+$/i.test(id)) throw Error('Record ID is invalid.');
  return {
    id, title:text(raw.title,160,'Title',true), buyer:text(raw.buyer,140,'Buyer',true),
    town:text(raw.town,100,'Location',true), kind:oneOf(raw.kind,CONTRACT_KINDS,'kind'),
    category:oneOf(raw.category,CONTRACT_CATEGORIES,'category'),
    sourceState:oneOf(raw.sourceState,SOURCE_STATES,'source status'), stage:oneOf(raw.stage,STAGES,'stage'),
    source:sourceURL(raw.source), checkedAt, deadline:deadlineValue(raw.deadline),
    questionDeadline:deadlineValue(raw.questionDeadline),
    scope:text(raw.scope,1800,'Scope'), economics:text(raw.economics,1600,'Economics'),
    nextStep:text(raw.nextStep,1600,'Next step')
  };
}
export function fingerprint(record) {
  const url = new URL(record.source);
  url.hash = '';
  for (const key of [...url.searchParams.keys()]) if (/^utm_/i.test(key)) url.searchParams.delete(key);
  url.searchParams.sort();
  return url.href.replace(/\/$/,'') + '|' + record.title.toLowerCase().replace(/\s+/g,' ').trim();
}
export function validateContracts(records) {
  if (!Array.isArray(records) || records.length > 500) throw Error('Use a list of up to 500 opportunities.');
  const ids = new Set(), keys = new Set();
  return records.map(raw => {
    const r = normalizeContract(raw), key = fingerprint(r);
    if (ids.has(r.id) || keys.has(key)) throw Error('Duplicate opportunity: ' + r.title);
    ids.add(r.id); keys.add(key); return r;
  });
}
export function mergeContracts(existing, incoming) {
  const result = validateContracts(existing), found = new Set(result.map(fingerprint)), ids = new Set(result.map(r => r.id));
  let skipped = 0, added = 0;
  for (const r of validateContracts(incoming)) {
    if (found.has(fingerprint(r)) || ids.has(r.id)) { skipped++; continue; }
    result.push(r); found.add(fingerprint(r)); ids.add(r.id); added++;
  }
  return { records:validateContracts(result), added, skipped };
}
export function updateContract(existing, next) {
  const record = normalizeContract(next);
  return validateContracts([...existing.filter(r=>r.id!==record.id), record]);
}
export function currentStatus(r, now = new Date()) {
  if (r.sourceState === 'Closed per source') return 'Closed per source';
  const day = new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  if (r.deadline && (dateOnly(r.deadline) ? r.deadline < day : Date.parse(r.deadline) <= now.valueOf())) return 'Deadline passed';
  if (r.deadline && dateOnly(r.deadline) && r.deadline === day) return 'Due today · verify time';
  return r.sourceState;
}
export function formatDeadline(value) {
  if (!value) return 'Not published';
  if (dateOnly(value)) return new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z')) + ' · exact time unverified';
  return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',dateStyle:'medium',timeStyle:'short'}).format(new Date(value))+' ET';
}
export function bidEconomics(input) {
  const vals = {};
  for (const [key, min, max] of [['rate',0.01,1e7],['crewHourly',0.01,1e6],['minutes',0.01,1e6],['extraCost',0,1e7],['paidStops',1,1e6],['targetMargin',0,99]]) {
    if (input[key] === '' || input[key] == null) throw Error('Fill in all operating assumptions.');
    const value = Number(input[key]); if (!Number.isFinite(value) || value < min || value > max) throw Error('Invalid '+ key +'.');
    vals[key] = value;
  }
  if (!Number.isInteger(vals.paidStops)) throw Error('Paid stops must be a whole number.');
  const costPerStop = vals.crewHourly * vals.minutes / 60 + vals.extraCost;
  const profitPerStop = vals.rate - costPerStop, revenue = vals.rate * vals.paidStops;
  return { costPerStop, profitPerStop, revenue, totalCost:costPerStop*vals.paidStops, profit:profitPerStop*vals.paidStops,
    margin:100*profitPerStop/vals.rate, breakEvenMinutes: Math.max(0, (vals.rate-vals.extraCost)*60/vals.crewHourly),
    targetMinutes:Math.max(0,(vals.rate*(1-vals.targetMargin/100)-vals.extraCost)*60/vals.crewHourly),
    meetsTarget: profitPerStop >= vals.rate*vals.targetMargin/100 };
}
