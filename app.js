/* ════════════════════════════════════════════════════════════════
   app.js  –  Aplicación del Clima
   Flujo:
     1. Usuario escribe ciudad  →  cityToCoords() usa Nominatim
     2. Con lat/lon  →  fetchWeather() consulta Open-Meteo
     3. Se renderizan los datos en el DOM
   ════════════════════════════════════════════════════════════════ */

// ── Selectores ──────────────────────────────────────────────────
const cityInput    = document.getElementById('cityInput');
const searchBtn    = document.getElementById('searchBtn');
const weatherCard  = document.getElementById('weatherCard');
const loadingEl    = document.getElementById('loadingSpinner');
const errorMsgEl   = document.getElementById('errorMsg');
const errorTextEl  = document.getElementById('errorText');

// ── Evento principal ─────────────────────────────────────────────
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

async function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return;

  showLoading();

  try {
    // PASO 1 – Geocodificación: ciudad → coordenadas
    const location = await cityToCoords(city);

    // PASO 2 – Clima: coordenadas → datos meteorológicos
    const weather = await fetchWeather(location.lat, location.lon);

    // PASO 3 – Renderizar
    renderWeather(location, weather);
    showCard();

  } catch (err) {
    showError(err.message);
  }
}

// ── PASO 1: Geocodificación con Nominatim (OpenStreetMap) ────────
// Nominatim es gratuito y no requiere API key.
// Devuelve lat, lon, nombre display y país.
async function cityToCoords(city) {
  const url = `https://nominatim.openstreetmap.org/search`
    + `?q=${encodeURIComponent(city)}`
    + `&format=json&limit=1&addressdetails=1`;

  const res = await fetch(url, {
    headers: { 'Accept-Language': 'es' }   // preferir resultados en español
  });

  if (!res.ok) throw new Error('Error al conectar con el servicio de geocodificación.');

  const data = await res.json();
  if (!data.length) throw new Error(`No se encontró la ciudad "${city}".`);

  const place = data[0];
  return {
    lat:     parseFloat(place.lat),
    lon:     parseFloat(place.lon),
    city:    place.address.city
           || place.address.town
           || place.address.village
           || place.name,
    country: place.address.country || '',
  };
}

// ── PASO 2: Clima con Open-Meteo (sin API key) ───────────────────
// Documentación: https://open-meteo.com/en/docs
async function fetchWeather(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('Las coordenadas recibidas no son válidas.');
  }

  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'weather_code',
      'wind_speed_10m',
      'visibility'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min'
    ].join(','),
    timezone: 'auto',
    forecast_days: '6'
  }).toString();

  let res;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('No fue posible conectar con el servicio meteorológico.');
  }

  if (!res.ok) {
    throw new Error(`Error al obtener el clima: HTTP ${res.status}.`);
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('La respuesta del servicio meteorológico no es válida.');
  }

  if (!data.current || !data.daily) {
    throw new Error('La API del clima devolvió datos incompletos.');
  }

  return data;
}

// ── PASO 3: Renderizar datos ─────────────────────────────────────
function renderWeather(location, data) {
  const c = data.current;
  const d = data.daily;

  // Cabecera
  document.getElementById('cityName').textContent    = location.city;
  document.getElementById('countryName').textContent = location.country;

  // Temperatura principal
  document.getElementById('tempValue').textContent   = Math.round(c.temperature_2m);
  document.getElementById('weatherDesc').textContent = wmoDescription(c.weather_code);
  document.getElementById('weatherIcon').textContent = wmoEmoji(c.weather_code);

  // Detalles
  document.getElementById('humidity').textContent    = `${c.relative_humidity_2m}%`;
  document.getElementById('windSpeed').textContent   = `${Math.round(c.wind_speed_10m)} km/h`;
  document.getElementById('feelsLike').textContent   = `${Math.round(c.apparent_temperature)}°`;
  document.getElementById('visibility').textContent  = c.visibility !== undefined
    ? `${(c.visibility / 1000).toFixed(1)} km`
    : '—';

  // Pronóstico de los próximos 5 días (ignoramos el día 0 = hoy)
  const forecastGrid = document.getElementById('forecastGrid');
  forecastGrid.innerHTML = '';

  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  for (let i = 1; i <= 5; i++) {
    const date    = new Date(d.time[i] + 'T12:00:00');
    const dayName = days[date.getDay()];
    const high    = Math.round(d.temperature_2m_max[i]);
    const low     = Math.round(d.temperature_2m_min[i]);
    const icon    = wmoEmoji(d.weather_code[i]);

    forecastGrid.innerHTML += `
      <div class="forecast-day">
        <span class="forecast-day-name">${dayName}</span>
        <span class="forecast-icon">${icon}</span>
        <span class="forecast-high">${high}°</span>
        <span class="forecast-low">${low}°</span>
      </div>`;
  }
}

// ── Helpers de UI ────────────────────────────────────────────────
function showLoading() {
  weatherCard.classList.add('hidden');
  errorMsgEl.classList.add('hidden');
  loadingEl.classList.remove('hidden');
}

function showCard() {
  loadingEl.classList.add('hidden');
  errorMsgEl.classList.add('hidden');
  weatherCard.classList.remove('hidden');
}

function showError(msg) {
  loadingEl.classList.add('hidden');
  weatherCard.classList.add('hidden');
  errorTextEl.textContent = msg;
  errorMsgEl.classList.remove('hidden');
}

// ── Tabla WMO: código → descripción y emoji ──────────────────────
// Referencia: https://open-meteo.com/en/docs#weathervariables
function wmoDescription(code) {
  const map = {
    0:  'Cielo despejado',
    1:  'Principalmente despejado', 2: 'Parcialmente nublado', 3: 'Nublado',
    45: 'Niebla', 48: 'Niebla con escarcha',
    51: 'Llovizna ligera', 53: 'Llovizna moderada', 55: 'Llovizna intensa',
    61: 'Lluvia ligera', 63: 'Lluvia moderada', 65: 'Lluvia intensa',
    71: 'Nevada ligera', 73: 'Nevada moderada', 75: 'Nevada intensa',
    77: 'Granizo',
    80: 'Chubascos ligeros', 81: 'Chubascos moderados', 82: 'Chubascos fuertes',
    85: 'Nevadas ligeras', 86: 'Nevadas fuertes',
    95: 'Tormenta eléctrica',
    96: 'Tormenta con granizo ligero', 99: 'Tormenta con granizo fuerte',
  };
  return map[code] ?? 'Condición desconocida';
}

function wmoEmoji(code) {
  if (code === 0)                return '☀️';
  if (code <= 2)                 return '🌤';
  if (code === 3)                return '☁️';
  if (code <= 48)                return '🌫';
  if (code <= 55)                return '🌦';
  if (code <= 65)                return '🌧';
  if (code <= 77)                return '❄️';
  if (code <= 82)                return '🌧';
  if (code <= 86)                return '🌨';
  if (code <= 99)                return '⛈';
  return '🌡';
}
