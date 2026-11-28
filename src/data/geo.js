// Places on the globe. `dir` is the side of the dot its label sits on.
export const PLACES = {
  ashburn: { lat: 39.04, lon: -77.49, name: 'Northern Virginia', note: 'The largest market, and full', dir: 'e' },
  // the campus Crusoe built, Oracle runs and OpenAI uses
  abilene: { lat: 32.5, lon: -99.78, name: 'Abilene, Texas', note: 'Crusoe, for Oracle and OpenAI', dir: 'w' },
  hyperion: { lat: 32.42, lon: -91.76, name: 'Richland Parish', note: 'Meta’s Hyperion', dir: 's' },
  memphis: { lat: 35.06, lon: -90.16, name: 'Memphis', note: 'xAI’s Colossus', dir: 'e' },
  ercot: { lat: 30.6, lon: -97.4, name: 'Texas', note: '474 GW waiting to connect', dir: 's' },
  spp: { lat: 34.75, lon: -92.29, name: 'Southwest Power Pool', note: 'Power you can be cut off from, while you wait', dir: 'n' },
  pjm: { lat: 40.1, lon: -75.45, name: 'PJM, the mid-Atlantic grid', note: 'Its fast lane was rejected', dir: 'n' },
  london: { lat: 51.51, lon: -0.13, name: 'London', note: 'Nscale, Fluidstack', dir: 'w' },
  amsterdam: { lat: 52.37, lon: 4.9, name: 'Amsterdam', note: 'Nebius', dir: 'e' },
  greenville: { lat: 34.85, lon: -82.39, name: 'Greenville', note: 'GE Vernova turbines', dir: 'e' },
  bergen: { lat: 60.39, lon: 5.32, name: 'Bergen', note: 'Gas engines', dir: 'e' },
  korea: { lat: 35.1, lon: 129.04, name: 'South Korea', note: 'The largest transformers', dir: 'e' },
  taoyuan: { lat: 25.06, lon: 121.28, name: 'Taiwan', note: 'Racks', dir: 'w' },
  guadalajara: { lat: 20.52, lon: -103.18, name: 'Guadalajara', note: 'Racks finished for US buyers', dir: 'w' },
};

// Routes show the usual direction of trade, not one particular shipment.
export const ARCS = [
  { id: 'turbines', from: 'greenville', to: 'abilene', lift: 0.05 },
  { id: 'engines', from: 'bergen', to: 'abilene' },
  { id: 'transformers', from: 'korea', to: 'abilene' },
  { id: 'rack', from: 'taoyuan', to: 'abilene' },
  { id: 'mex', from: 'taoyuan', to: 'guadalajara' },
  { id: 'mexus', from: 'guadalajara', to: 'abilene', lift: 0.03 },
];
