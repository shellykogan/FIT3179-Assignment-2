const DEFAULTS = {
  yearParam: 2022,
  sexParam: 'Women',
  bmiParam: 'Obese1',
  countryParam: 'Australia'
};
const YEARS = Array.from({length: 2022 - 1990 + 1}, (_,i) => 1990 + i);

const SPECS = {
  map:  'js/obesity_map.vg.json',
  pie:  'js/pie_chart.vg.json',
  ts:   'js/timeseries_chart.vg.json',
  bars: 'js/obesity_bars_country.vg.json'
};

const $ = id => document.getElementById(id);
const debounce = (fn, ms=120) => { let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),ms); }; };

function setSignalIfPresent(view, name, value){
  try { view.signal(name, value).run(); } catch(_) {}
}
function setAll(views, name, value){ views.forEach(v => setSignalIfPresent(v, name, value)); }

// Init controls
(function initControls(){
  const yearEl = $('yearParam');
  yearEl.innerHTML = YEARS.map(y => `<option value="${y}">${y}</option>`).join('');
  yearEl.value = DEFAULTS.yearParam;
  $('sexParam').value = DEFAULTS.sexParam;
  $('bmiParam').value = DEFAULTS.bmiParam;
  $('countryParam').value = DEFAULTS.countryParam;
})();

// Embed & wire
(async function(){
  const opts = { actions:false };
  const [map, pie, ts, bars] = await Promise.all([
    vegaEmbed('#map',  SPECS.map,  opts),
    vegaEmbed('#pie',  SPECS.pie,  opts),
    vegaEmbed('#ts',   SPECS.ts,   opts),
    vegaEmbed('#bars', SPECS.bars, opts)
  ]);
  const views = [map.view, pie.view, ts.view, bars.view];

  // push defaults
  setAll(views, 'yearParam',    DEFAULTS.yearParam);
  setAll(views, 'sexParam',     DEFAULTS.sexParam);
  setAll(views, 'bmiParam',     DEFAULTS.bmiParam);
  setAll(views, 'countryParam', DEFAULTS.countryParam);

  // listeners
  $('yearParam').addEventListener('input',   e => setAll(views, 'yearParam',    +e.target.value));
  $('sexParam').addEventListener('input',    e => setAll(views, 'sexParam',      e.target.value));
  $('bmiParam').addEventListener('input',    e => setAll(views, 'bmiParam',      e.target.value));
  $('countryParam').addEventListener('input', debounce(e => setAll(views, 'countryParam', e.target.value)));
})();
