let data;
let clockInterval;
const trigger = document.querySelector(".custom-select-trigger");
const dropdown = document.querySelector(".custom-select-dropdown");
const distenation = document.getElementById("selected-destination");
const search = document.getElementById("global-country-search");
const countryHeader = document.querySelector(".dashboard-country-header");
const explore = document.querySelector("#global-search-btn");
const local_time = document.querySelector(".local-time-display");
const countrygrid = document.querySelector(".dashboard-country-grid");
const toastContainer = document.getElementById("toast-container");
const dashboard_country_extras = document.getElementById(
  "dashboard-country-extras"
);
const map = document.getElementById("dashboard-country-map");
const country_place_holder = document.getElementById(
  "country-info-placeholder"
);
const dashboard_country_info_section = document.getElementById(
  "dashboard-country-info"
);
let selectedCountry=null;



const weather_content = document.getElementById("weather-content");
const originalWeatherHTML = weather_content.innerHTML;

const loading_spinner = document.getElementById("loading-overlay");

// 1. جلب البيانات
(async function countries() {
  try {
    const response = await fetch(
      "https://date.nager.at/api/v3/AvailableCountries"
    );
    data = await response.json();
    refresh();
    renderCountries(data);
  } catch (error) {
    console.error("خطأ في جلب البيانات:", error);
  }
})();

// 2. دالة الـ Refresh
function refresh() {
  
  holidays_selection.innerHTML = "";
  trigger.innerHTML = `
      <span class="selected-text">Select Country</span>
      <i class="arrow"><svg class="svg-inline--fa fa-chevron-down" viewBox="0 0 512 512"><path fill="currentColor" d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path></svg></i>
    `;

  distenation.classList.add("hidden"); // إضافة الكلاس
  trigger.classList.remove("open");
  dropdown.classList.remove("open");
  countryHeader.classList.add("hidden");
  countrygrid.classList.add("hidden");
  local_time.classList.add("hidden");
  dashboard_country_extras.classList.add("hidden");
  map.classList.add("hidden");
  distenation.classList.add("hidden");
  dashboard_country_info_section.innerHTML = `
      <div class="country-info-placeholder">
      <div class="placeholder-icon">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
      </div>
      <p>Select a country to view detailed information</p>
    </div>
     `;
  holidays_content.innerHTML = `
     <div class="empty-state">
              <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar-xmark" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="calendar-xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M160 0c17.7 0 32 14.3 32 32V64H320V32c0-17.7 14.3-32 32-32s32 14.3 32 32V64h48c26.5 0 48 21.5 48 48v48H32V112c0-26.5 21.5-48 48-48h48V32c0-17.7 14.3-32 32-32zM32 192H480V464c0 26.5-21.5 48-48 48H80c-26.5 0-48-21.5-48-48V192zM337 305c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47z"></path></svg></i></div>
              <h3>No Country Selected</h3>
              <p>Select a country from the dashboard to explore public holidays</p>
              <button class="btn btn-primary" id="go-To-Dashboard" >

                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
                Go to Dashboard
              </button>
            </div>
     `;
  const goDashboardBtn = document.getElementById("go-To-Dashboard");

  if (goDashboardBtn) {
    goDashboardBtn.addEventListener("click", () => {
      dashboardView.classList.add("active");
      holidaysView.classList.remove("active");
      dashboardLink.classList.add("active");
      holidaysLink.classList.remove("active");
      event_view.classList.remove("active");
      event_link.classList.remove("active");
      week_view.classList.remove("active");
      long_week_link.classList.remove("active");
    });
  }
  document.getElementById("events-content").innerHTML = `
<div class="empty-state">
              <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-ticket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="ticket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M64 64C28.7 64 0 92.7 0 128v64c0 8.8 7.4 15.7 15.7 18.6C34.5 217.1 48 235 48 256s-13.5 38.9-32.3 45.4C7.4 304.3 0 311.2 0 320v64c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V320c0-8.8-7.4-15.7-15.7-18.6C541.5 294.9 528 277 528 256s13.5-38.9 32.3-45.4c8.3-2.9 15.7-9.8 15.7-18.6V128c0-35.3-28.7-64-64-64H64zm64 112l0 160c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16V176c0-8.8-7.2-16-16-16H144c-8.8 0-16 7.2-16 16zM96 160c0-17.7 14.3-32 32-32H448c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V160z"></path></svg></i></div>
              <h3>No City Selected</h3>
              <p>Select a country and city from the dashboard to discover events</p>
              <button class="btn btn-primary" id="go-To-Dashboard-event">
                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
                Go to Dashboard
              </button>
            </div>
`;
  const dash_event = document.getElementById("go-To-Dashboard-event");
  if (dash_event) {
    dash_event.addEventListener("click", () => {
      dashboardView.classList.add("active");
      holidaysView.classList.remove("active");
      event_link.classList.remove("active");
      event_view.classList.remove("active");
      dashboardLink.classList.add("active");
      holidaysLink.classList.remove("active");
      weatherlink.classList.remove("active");
      week_view.classList.remove("active");
      long_week_link.classList.remove("active");
    });
  }

  weather_content.innerHTML = `
<div id="weather-empty-state" class="empty-state">
      <div class="empty-icon"><i class="fa-solid fa-cloud-question"></i></div>
      <h3>No City Selected</h3>
      <p>Select a country and city from the dashboard to see the weather forecast</p>
      <button class="btn btn-primary" id="go-to-dashboard-weather">
         <i class="fa-solid fa-globe"></i> Go to Dashboard
      </button>
</div>`;

  const dash_weather = document.getElementById("go-to-dashboard-weather");
  if (dash_weather) {
    dash_weather.addEventListener("click", function () {
      dashboardView.classList.add("active");
      holidaysView.classList.remove("active");
      event_link.classList.remove("active");
      event_view.classList.remove("active");
      dashboardLink.classList.add("active");
      holidaysLink.classList.remove("active");
      weatherlink.classList.remove("active");
      week_view.classList.remove("active");
      weatherView.classList.remove("active");
      long_week_link.classList.remove("active");
    });
  }
  document.getElementById("lw-content").innerHTML = `
<div class="empty-state">
              <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-umbrella-beach" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="umbrella-beach" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M346.3 271.8l-60.1-21.9L214 448H32c-17.7 0-32 14.3-32 32s14.3 32 32 32H544c17.7 0 32-14.3 32-32s-14.3-32-32-32H282.1l64.1-176.2zm121.1-.2l-3.3 9.1 67.7 24.6c18.1 6.6 38-4.2 39.6-23.4c6.5-78.5-23.9-155.5-80.8-208.5c2 8 3.2 16.3 3.4 24.8l.2 6c1.8 57-7.3 113.8-26.8 167.4zM462 99.1c-1.1-34.4-22.5-64.8-54.4-77.4c-.9-.4-1.9-.7-2.8-1.1c-33-11.7-69.8-2.4-93.1 23.8l-4 4.5C272.4 88.3 245 134.2 226.8 184l-3.3 9.1L434 269.7l3.3-9.1c18.1-49.8 26.6-102.5 24.9-155.5l-.2-6zM107.2 112.9c-11.1 15.7-2.8 36.8 15.3 43.4l71 25.8 3.3-9.1c19.5-53.6 49.1-103 87.1-145.5l4-4.5c6.2-6.9 13.1-13 20.5-18.2c-79.6 2.5-154.7 42.2-201.2 108z"></path></svg></i></div>
              <h3>No Country Selected</h3>
              <p>Select a country from the dashboard to discover long weekend opportunities</p>
              <button class="btn btn-primary" id="go-to-dashboard-lw">
                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
                Go to Dashboard
              </button>
            </div>

`;
  const go_to_dashboard_lw = document.getElementById("go-to-dashboard-lw");
  go_to_dashboard_lw.addEventListener("click", function () {
    dashboardView.classList.add("active");
    holidaysView.classList.remove("active");
    event_link.classList.remove("active");
    event_view.classList.remove("active");
    dashboardLink.classList.add("active");
    holidaysLink.classList.remove("active");
    weatherlink.classList.remove("active");
    week_view.classList.remove("active");
    weatherView.classList.remove("active");
    long_week_link.classList.remove("active");
  });

  document.getElementById("sun-times-content").innerHTML = `
<div class="empty-state">
              <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-sun" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg></i></div>
              <h3>No City Selected</h3>
              <p>Select a country and city from the dashboard to see sunrise and sunset times</p>
              <button class="btn btn-primary" id="go-to-dashboard-btn-sun">
                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
                Go to Dashboard
              </button>
            </div>

`;
  const dash_suntimes = document.getElementById("go-to-dashboard-btn-sun");

  dash_suntimes.addEventListener("click", () => {
    dashboardView.classList.add("active");
    holidaysView.classList.remove("active");
    event_link.classList.remove("active");
    event_view.classList.remove("active");
    dashboardLink.classList.add("active");
    holidaysLink.classList.remove("active");
    weatherlink.classList.remove("active");
    week_view.classList.remove("active");
    weatherView.classList.remove("active");
    long_week_link.classList.remove("active");
    currency_link.classList.remove("active");
    currency_view.classList.remove("active");
    sunTimes.classList.remove("active");
    sunTimesLink.classList.remove("active");
  });
}

// 3. عرض الدول
function renderCountries(countriesList) {
  const globalCountryOptions = document.getElementById(
    "global-country-options"
  );
  globalCountryOptions.innerHTML = "";

  countriesList.forEach((country) => {
    const option = document.createElement("div");
    option.className = "custom-select-option";
    option.innerHTML = `
            <img src="https://flagcdn.com/${country.countryCode.toLowerCase()}.svg" class="flag-img">
            <span class="country-name">${country.name}</span>
            <span class="country-code">${country.countryCode}</span>
        `;

    option.addEventListener("click", function () {
      trigger.innerHTML = `
                <span class="flag"><img src="https://flagcdn.com/${country.countryCode.toLowerCase()}.svg" class="flag-img"></span>
                <span class="selected-text">${country.name}</span>
                <i class="arrow"><svg class="svg-inline--fa fa-chevron-down" viewBox="0 0 512 512"><path fill="currentColor" d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path></svg></i>
            `;

      distenation.classList.remove("hidden");
      distenation.innerHTML = `
                <div class="selected-flag"><img src="https://flagcdn.com/${country.countryCode.toLowerCase()}.svg"></div>
                <div class="selected-info"><span class="selected-country-name">${
                  country.name
                }</span></div>
                <button class="clear-selection-btn" id="clear-selection-btn"><i class="fa-solid fa-xmark"></i></button>
            `;

      trigger.classList.remove("open");
      dropdown.classList.remove("open");

      get_country_by_code(country.countryCode);
      // Get_Public_Holidays_by_Year(country.countryCode);
      
    });
    globalCountryOptions.appendChild(option);
  });

}


function showToast(message) {
  const toastContainer = document.getElementById("toast-container");

  const toast = document.createElement("div");
  toast.className = "toast success";
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check"></i>
    <span>${message}</span>
    <button class="toast-close">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  toast.querySelector(".toast-close").onclick = () => toast.remove();

  toastContainer.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 300);
  }, 1700);
}
function toastwarning(message) {
  const toastContainer = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast warning";
  toast.innerHTML = `
    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>
    <span>${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"></path></svg></i>
    </button>
`;
toast.querySelector(".toast-close").onclick = () => toast.remove();

toastContainer.appendChild(toast);

// Auto remove
setTimeout(() => {
  toast.classList.add("hide");
  setTimeout(() => toast.remove(), 300);
}, 1700);
}



explore.onclick = function () {

  // 1. إذا لم يتم اختيار أي شيء من القائمة أصلاً
  if (trigger.querySelector(".selected-text").textContent === "Select Country") {
      toastwarning("Please select a country first");
      return;
  }

  // 2. إذا تم الاختيار ولكن البيانات لم تصل بعد من الـ API
  if (!selectedCountry) {
      toastwarning("Still loading country data, please wait a moment...");
      return;
  }
  
  // 3. إذا كل شيء تمام
  renderCountryDashboard(selectedCountry);
};


function renderCountryDashboard(country) {
  countryHeader.classList.remove("hidden");
  countrygrid.classList.remove("hidden");
  local_time.classList.remove("hidden");
  dashboard_country_extras.classList.remove("hidden");
  map.classList.remove("hidden");
  showToast(`Exploring ${country.name.common}`);

  dashboard_country_info_section.innerHTML = `
      <div class="dashboard-country-header">
        <img src="${country.flags.svg}" alt="${country.name.common}" class="dashboard-country-flag">
        <div class="dashboard-country-title">
          <h3>${country.name.common}</h3>
          <p class="official-name">${country.name.official}</p>
          <span class="region"><i class="fa-solid fa-location-dot"></i> ${country.region} • ${country.subregion || ""}</span>
        </div>
      </div>
      
      <div class="dashboard-local-time">
        <div class="local-time-display">
          <i class="fa-solid fa-clock"></i>
          <span class="local-time-value" id="country-local-time">--:--:--</span>
          <span class="local-time-zone">${country.timezones[0]}</span>
        </div>
      </div>
      
      <div class="dashboard-country-grid">
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-building-columns"></i>
          <span class="label">Capital</span>
          <span class="value">${country.capital ? country.capital[0] : "N/A"}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-users"></i>
          <span class="label">Population</span>
          <span class="value">${country.population.toLocaleString()}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-ruler-combined"></i>
          <span class="label">Area</span>
          <span class="value">${country.area.toLocaleString()} km²</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-globe"></i>
          <span class="label">Continent</span>
          <span class="value">${country.continents[0]}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-phone"></i>
          <span class="label">Calling Code</span>
          <span class="value">${country.idd.root}${country.idd.suffixes ? country.idd.suffixes[0] : ""}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-car"></i>
          <span class="label">Driving Side</span>
          <span class="value" style="text-transform: capitalize;">${country.car.side}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-calendar-week"></i>
          <span class="label">Week Starts</span>
          <span class="value" style="text-transform: capitalize;">${country.startOfWeek}</span>
        </div>
      </div>
      
      <div class="dashboard-country-extras" id="dashboard-country-extras">
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-coins"></i> Currency</h4>
          <div class="extra-tags">
            <span class="extra-tag">
              ${Object.values(country.currencies)[0].name} (${Object.keys(country.currencies)[0]} ${Object.values(country.currencies)[0].symbol || ""})
            </span>
          </div>
        </div>
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-language"></i> Languages</h4>
          <div class="extra-tags">
            ${Object.values(country.languages).map((lang) => `<span class="extra-tag">${lang}</span>`).join("")}
          </div>
        </div>
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
          <div class="extra-tags">
            ${country.borders ? country.borders.map((border) => `<span class="extra-tag border-tag">${border}</span>`).join("") : '<span class="extra-tag">None</span>'}
          </div>
        </div>
      </div>
      
      <div class="dashboard-country-actions" id="dashboard-country-map">
        <a href="${country.maps.googleMaps}" target="_blank" class="btn-map-link">
          <i class="fa-solid fa-map"></i> View on Google Maps
        </a>
      </div>
  `;
   document.getElementById("dashboard-country-info").classList.remove("hidden");
  document.querySelector(".country-info-placeholder").classList.add("hidden");

  startClock(country.timezones[0]);
}
async function get_country_by_code(code) {
  try {
    
      explore.disabled = true; 
      selectedCountry = null; 

      const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
      const res = await response.json();

      if (res && res.length > 0) {
          selectedCountry = res[0];
          updateCityToCapital();
      }
  } catch (err) {
      console.error("Error fetching country:", err);
      toastwarning("Failed to fetch country details.");
  } finally {
      explore.disabled = false; 
  }
}

function explore_country(country) {
  countryHeader.innerHTML = `
        <img src="${country.flags.svg}" class="dashboard-country-flag">
        <div class="dashboard-country-title">
            <h3>${country.name.common}</h3>
            <p>${country.name.official}</p>
            <span><i class="fa-solid fa-location-dot"></i>${country.region}</span>
        </div>
    `;
  local_time.innerHTML = ` <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time"></span>
                  <span class="local-time-zone">${country.timezones[0]}</span>`;

  startClock(country.timezones[0]);
  countrygrid.innerHTML = `
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-building-columns"></i>
    <span class="label">Capital</span>
    <span class="value">${country.capital[0]}</span>
  </div>
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-users"></i>
    <span class="label">Population</span>
    <span class="value">${country.population.toLocaleString()}</span>
  </div>
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-ruler-combined"></i>
    <span class="label">Area</span>
    <span class="value">${country.area.toLocaleString()} km²</span>
  </div>
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-globe"></i>
    <span class="label">Continent</span>
    <span class="value">${country.continents[0]}</span>
  </div>
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-phone"></i>
    <span class="label">Calling Code</span>
    <span class="value">${country.idd.root}${country.idd.suffixes[0]}</span>
  </div>
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-car"></i>
    <span class="label">Driving Side</span>
    <span class="value">${country.car.side}</span>
  </div>
  <div class="dashboard-country-detail">
    <i class="fa-solid fa-calendar-week"></i>
    <span class="label">Week Starts</span>
    <span class="value">${country.startOfWeek}</span>
  </div>
`;
  
  const currencyKey = Object.keys(country.currencies)[0]; // eg: 'USD'
  const currencyName = country.currencies[currencyKey].name;
  const currencySymbol = country.currencies[currencyKey].symbol;

  // اللغة
  const languageKey = Object.keys(country.languages)[0]; // eg: 'eng'
  const languageName = country.languages[languageKey];

  // الجيران
  let neighborsHTML = "None";
  if (country.borders && country.borders.length > 0) {
    neighborsHTML = country.borders
      .map((code) => `<span class="extra-tag border-tag">${code}</span>`)
      .join("");
  }

  // اضافة البيانات للـ dashboard
  dashboard_country_extras.innerHTML = `
  <div class="dashboard-country-extra">
    <h4><i class="fa-solid fa-coins"></i> Currency</h4>
    <div class="extra-tags">
      <span class="extra-tag">${currencyName} (${currencyKey} ${currencySymbol})</span>
    </div>
  </div>
  <div class="dashboard-country-extra">
    <h4><i class="fa-solid fa-language"></i> Languages</h4>
    <div class="extra-tags">
      <span class="extra-tag">${languageName}</span>
    </div>
  </div>
  <div class="dashboard-country-extra">
    <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
    <div class="extra-tags">
      ${neighborsHTML}
    </div>
  </div>
`;
  map.innerHTML = `
  <a href="${country.maps.googleMaps}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
                `;
}


function startClock(timezoneStr) {
  clearInterval(clockInterval);
  clockInterval = setInterval(() => {
    const timeEl = document.getElementById("country-local-time");
    if (!timeEl) return;

    let offset = 0;
    const cleanTz = timezoneStr.replace("UTC", "").replace(":", ".");
    if (cleanTz.includes("+")) offset = parseFloat(cleanTz.split("+")[1]);
    else if (cleanTz.includes("-")) offset = -parseFloat(cleanTz.split("-")[1]);

    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const targetDate = new Date(utc + 3600000 * offset);

    timeEl.textContent = targetDate.toLocaleTimeString("en-US");
  }, 1000);
}

// 7. دالة الـ Clear (حل مشكلة عدم الإخفاء)
distenation.addEventListener("click", (e) => {
  
  if (e.target.closest("#clear-selection-btn")) {
    e.stopPropagation();
    resetToDefault(); 
  }
});

function resetToDefault() {
  
  selectedCountry = null;
  clearInterval(clockInterval);


  countryHeader?.classList.add("hidden");
  countrygrid?.classList.add("hidden");
  local_time?.classList.add("hidden");
  dashboard_country_extras?.classList.add("hidden");
  map?.classList.add("hidden");
  distenation.classList.add("hidden");

  // 3. إعادة الـ Placeholder والـ UI لوضع البداية
  dashboard_country_info_section.innerHTML = `
      <div class="country-info-placeholder">
        <div class="placeholder-icon">
           <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
        </div>
        <p>Select a country to view detailed information</p>
      </div>`;

  if (country_place_holder) {
    country_place_holder.classList.remove("hidden");
  }

  map.innerHTML = "";
  toastwarning("Selection cleared")

  
  trigger.innerHTML = `
      <span class="selected-text">Select Country</span>
      <i class="arrow"><svg class="svg-inline--fa fa-chevron-down" viewBox="0 0 512 512"><path fill="currentColor" d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path></svg></i>
    `;
}




// البحث
search.addEventListener("input", function () {
  const val = this.value.toLowerCase();
  const filtered = data.filter(
    (c) =>
      c.name.toLowerCase().includes(val) ||
      c.countryCode.toLowerCase().includes(val)
  );
  renderCountries(filtered);
});

trigger.onclick = () => {
  trigger.classList.toggle("open");
  dropdown.classList.toggle("open");
};
window.addEventListener("load", () => {
  loadPlansFromStorage();
  filterPlans();
  refresh();
});

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const holidaysLink = document.getElementById("holidays-link");
const holidaysView = document.getElementById("holidays-view");
const dashboardView = document.getElementById("dashboard-view");
const dashboardLink = document.getElementById("dashboard-link");
const global_year = document.getElementById("global-year");
const header_card = document.querySelector(".view-header-card");
const holidays_selection = document.getElementById("holidays-selection");
const holidays_content = document.getElementById("holidays-content");

dashboardLink.addEventListener("click", () => {
  dashboardView.classList.add("active");
  holidaysView.classList.remove("active");
  event_link.classList.remove("active");
  event_view.classList.remove("active");
  dashboardLink.classList.add("active");
  holidaysLink.classList.remove("active");
  weatherlink.classList.remove("active");
  week_view.classList.remove("active");
  long_week_link.classList.remove("active");
  weatherView.classList.remove("active");
  currency_link.classList.remove("active");
  currency_view.classList.remove("active");
  sunTimes.classList.remove("active");
  sunTimesLink.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
});

holidaysLink.addEventListener("click", () => {
  holidaysView.classList.add("active");
  dashboardView.classList.remove("active");
  holidaysLink.classList.add("active");
  dashboardLink.classList.remove("active");
  event_link.classList.remove("active");
  event_view.classList.remove("active");
  weatherlink.classList.remove("active");
  weatherView.classList.remove("active");
  week_view.classList.remove("active");
  long_week_link.classList.remove("active");
  currency_link.classList.remove("active");
  currency_view.classList.remove("active");
  sunTimes.classList.remove("active");
  sunTimesLink.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
  Get_Public_Holidays_by_Year();
});

let holidays = [];

async function Get_Public_Holidays_by_Year() {
  loading_spinner.classList.remove("hidden");
  const year = global_year.value;
  if (selectedCountry == null) {
    console.log("No country selected.");
    loading_spinner.classList.add("hidden");
    return;
  }
  const code = selectedCountry.cca2;
  loading_spinner.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/${code}`
    );
    holidays = await response.json();
    if (holidays) {
      loading_spinner.classList.add("hidden");
      render_holidays();
    } else {
      loading_spinner.classList.add("hidden");
      console.log("No holidays found.");
    }
  } catch (error) {
    console.error("API Error:", error);
    loading_spinner.classList.add("hidden");
  }
}
function render_holidays() {
  if (!selectedCountry) {
    holidays_selection.innerHTML = "";
  } 

  holidays_selection.innerHTML = `
   <div class="current-selection-badge">
                <img 
  src="https://flagcdn.com/w40/${selectedCountry.cca2.toLowerCase()}.png" 
  class="selection-flag"
  alt="Flag of ${selectedCountry.name.common}"
>
                <span>${selectedCountry.name.common}</span>
                <span class="selection-year">${global_year.value}</span>
              </div>
  `;
  holidays_content.innerHTML = "";

  holidays.map((holiday) => {
    const dateObj = new Date(holiday.date);
    const day = dateObj.getDate();
    const month = dateObj.toLocaleString("en-US", { month: "short" });
    const weekday = dateObj.toLocaleString("en-US", { weekday: "long" });
    const type = holiday.types[0] || "Public";

    holidays_content.innerHTML += `
    
    
     <div class="holiday-card">
              <div class="holiday-card-header">
                <div class="holiday-date-box"><span class="day">${day}</span><span class="month">${month}</span></div>
                <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>${holiday.localName}</h3>
              <p class="holiday-name">${holiday.name}</p>
              <div class="holiday-card-footer">
                <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${weekday}</span>
                <span class="holiday-type-badge">${type}</span>
              </div>
            </div>
    
    `;
  });
}
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const event_view = document.getElementById("events-view");
const event_link = document.getElementById("events-link");

event_link.addEventListener("click", () => {
  event_view.classList.add("active");
  dashboardView.classList.remove("active");
  event_link.classList.add("active");
  dashboardLink.classList.remove("active");
  holidaysLink.classList.remove("active");
  holidaysView.classList.remove("active");
  weatherlink.classList.remove("active");
  weatherView.classList.remove("active");
  week_view.classList.remove("active");
  long_week_link.classList.remove("active");
  currency_link.classList.remove("active");
  currency_view.classList.remove("active");
  sunTimes.classList.remove("active");
  sunTimesLink.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
  Get_events();
});

let eventsData = [];

async function Get_events() {
  if (!selectedCountry) return;

 
  render_events([]);

  const code = selectedCountry.cca2;
  const capital = selectedCountry.capital ? selectedCountry.capital[0] : "";

  // 2. بناء الرابط الديناميكي
  const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&countryCode=${code}&city=${encodeURIComponent(
    capital
  )}&size=20`;
  loading_spinner.classList.remove("hidden");

  try {
    const response = await fetch(url);
    const res = await response.json();

    // 3. لو فيه داتا فعلاً، نحدث الهيدر تاني لو حابب أو نرسم الكروت
    if (res._embedded && res._embedded.events) {
      eventsData = res._embedded.events;
      render_events(eventsData);
      loading_spinner.classList.add("hidden");
      // هنا تنادي دالة رسم الكروت اللي بتملى الـ events-content
    } else {
      console.log("No events found for this selection");
    
      document.getElementById("events-content").innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-ticket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="ticket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M64 64C28.7 64 0 92.7 0 128v64c0 8.8 7.4 15.7 15.7 18.6C34.5 217.1 48 235 48 256s-13.5 38.9-32.3 45.4C7.4 304.3 0 311.2 0 320v64c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V320c0-8.8-7.4-15.7-15.7-18.6C541.5 294.9 528 277 528 256s13.5-38.9 32.3-45.4c8.3-2.9 15.7-9.8 15.7-18.6V128c0-35.3-28.7-64-64-64H64zm64 112l0 160c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16V176c0-8.8-7.2-16-16-16H144c-8.8 0-16 7.2-16 16zM96 160c0-17.7 14.3-32 32-32H448c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V160z"></path></svg></i></div>
        <h3>No Events Found</h3>
        <p>No events found for this location</p>
      </div>
      
      `;
      loading_spinner.classList.add("hidden");
    }
  } catch (error) {
    console.error("API Error:", error);
  } finally {
    loading_spinner.classList.add("hidden");
  }
}

function render_events(eventss) {
  const eventHeaderContainer = document.getElementById("events-view-header");
  const event_content = document.getElementById("events-content");
  if (!eventHeaderContainer || !selectedCountry) return;

  const countryName = selectedCountry.name.common;
  const countryCode = selectedCountry.cca2.toLowerCase();

  // Get the city name
  const cityName =
    eventss && eventss.length > 0
      ? eventss[0]._embedded?.venues?.[0]?.city?.name
      : selectedCountry.capital
      ? selectedCountry.capital[0]
      : "";

  eventHeaderContainer.innerHTML = `
    <div class="view-header-icon"><i class="fa-solid fa-ticket"></i></div>
    <div class="view-header-content">
      <h2>Events Explorer</h2>
      <p>Discover concerts, sports, theatre and more in cities worldwide</p>
    </div>
    <div class="view-header-selection" id="events-selection" style="display: flex !important;">
      <div class="current-selection-badge">
        <img src="https://flagcdn.com/w40/${countryCode}.png" 
             alt="${countryName}" 
             class="selection-flag">
        <span>${countryName}</span>
        ${cityName ? `<span class="selection-city">${cityName}</span>` : ""}
      </div>
    </div>
  `;
  event_content.innerHTML = "";
  eventss.map((event) => {
    const date = event.dates.start.localDate;
    const time = event.dates.start.localTime || "";

    event_content.innerHTML += `
     <div class="event-card">
              <div class="event-card-image">
                <img src="${event.images[0].url}" alt="Jazz Night">
                <span class="event-card-category">${
                  event.classifications[0].segment.name
                }</span>
                <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
              </div>
              <div class="event-card-body">
                <h3>${event.name}</h3>
                <div class="event-card-info">
                 <div><i class="fa-regular fa-calendar"></i> ${date} ${
      time ? "at " + time : ""
    }</div>
                  <div><i class="fa-solid fa-location-dot"></i>${
                    event._embedded.venues[0].name
                  }</div>
                </div>
                <div class="event-card-footer">
                  <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
                  <a href="${
                    event.url
                  }" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>
    `;
  });
}
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const weatherlink = document.getElementById("weather-link");
const weatherView = document.getElementById("weather-view");

weatherlink.addEventListener("click", () => {
  dashboardLink.classList.remove("active");
  dashboardView.classList.remove("active");
  event_link.classList.remove("active");
  event_view.classList.remove("active");
  holidaysLink.classList.remove("active");
  holidaysView.classList.remove("active");
  weatherlink.classList.add("active");
  weatherView.classList.add("active");
  week_view.classList.remove("active");
  long_week_link.classList.remove("active");
  currency_link.classList.remove("active");
  currency_view.classList.remove("active");
  sunTimes.classList.remove("active");
  sunTimesLink.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
  get_weather();
});

let weather;
async function get_weather() {
  if (!selectedCountry) return;

  // 1. استخراج الإحداثيات الحقيقية من البلد اللي اخترته
  const [lat, lng] = selectedCountry.latlng;
  loading_spinner.classList.remove("hidden");

  try {
    
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`
    );

    weather = await response.json();

    if (weather) {
      loading_spinner.classList.add("hidden");
      console.log(weather);
      show_weather(weather);
    }
  } catch (error) {
    loading_spinner.classList.add("hidden");
    console.error("API Error:", error);
  }
}
function getWeatherDetails(code) {
  if (code === 0)
    return { text: "Clear sky", icon: "fa-sun", class: "weather-sunny" };
  if ([1, 2, 3].includes(code))
    return {
      text: "Partly Cloudy",
      icon: "fa-cloud-sun",
      class: "weather-cloudy",
    };
  if ([45, 48].includes(code))
    return { text: "Fog", icon: "fa-smog", class: "weather-foggy" };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return {
      text: "Rainy",
      icon: "fa-cloud-showers-heavy",
      class: "weather-rainy",
    };
  if ([71, 73, 75].includes(code))
    return { text: "Snow fall", icon: "fa-snowflake", class: "weather-snowy" };
  if ([95, 96, 99].includes(code))
    return {
      text: "Thunderstorm",
      icon: "fa-cloud-bolt",
      class: "weather-stormy",
    };
  return { text: "Unknown", icon: "fa-cloud", class: "weather-default" };
}

function show_weather(weather) {
 
  weather_content.innerHTML = originalWeatherHTML;

 
  const weatherheader = document.getElementById("weather-header");
  const weatherHero = document.getElementById("weather-hero");
  const weatherGrid = document.getElementById("weather-details-grid");
  const hourly_scroll = document.getElementById("hourly-scroll");
  const forecast_list = document.getElementById("forecast-list");

  // تأكد إن فيه بلد مختار
  if (!selectedCountry) {
    console.warn("No country selected!");
    return;
  }


  const countryCode = selectedCountry.cca2.toLowerCase();
  const countryName = selectedCountry.name.common;
  const capitalName = selectedCountry.capital
    ? selectedCountry.capital[0]
    : "N/A";
  const details = getWeatherDetails(weather.current.weather_code);

  
  if (weatherheader) {
    weatherheader.innerHTML = `
          <div class="view-header-icon"><i class="fa-solid fa-cloud-sun"></i></div>
          <div class="view-header-content">
              <h2>Weather Forecast</h2>
              <p>Check 7-day weather forecasts for cities around the world</p>
          </div>
          <div class="view-header-selection" style="display: flex !important;">
              <div class="current-selection-badge">
                  <img src="https://flagcdn.com/w40/${countryCode}.png" alt="${countryName}" class="selection-flag">
                  <span>${countryName}</span>
                  <span class="selection-city">${capitalName}</span>
              </div>
          </div>
      `;
  }

  // 5. رسم الـ Hero Card
  if (weatherHero) {
    const dateObj = new Date(weather.current.time);
    const formattedDate = dateObj.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

    weatherHero.className = "weather-hero-card " + details.class; 
    weatherHero.innerHTML = `
          <div class="weather-location">
              <i class="fa-solid fa-location-dot"></i>
              <span>${capitalName}</span>
              <span class="weather-time">${formattedDate}</span>
          </div>
          <div class="weather-hero-main">
              <div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid ${
                    details.icon
                  }"></i></div>
                  <div class="weather-hero-temp">
                      <span class="temp-value">${Math.round(
                        weather.current.temperature_2m
                      )}</span>
                      <span class="temp-unit">°C</span>
                  </div>
              </div>
              <div class="weather-hero-right">
                  <div class="weather-condition">${details.text}</div>
                  <div class="weather-feels">Feels like ${Math.round(
                    weather.current.apparent_temperature
                  )}°C</div>
                  <div class="weather-high-low">
                      <span class="high"><i class="fa-solid fa-arrow-up"></i>${Math.round(
                        weather.daily.temperature_2m_max[0]
                      )}°</span>
                      <span class="low"><i class="fa-solid fa-arrow-down"></i>${Math.round(
                        weather.daily.temperature_2m_min[0]
                      )}°</span>
                  </div>
              </div>
          </div>
      `;
  }

  // 6. رسم الـ Details Grid
  if (weatherGrid) {
    weatherGrid.innerHTML = `
          <div class="weather-detail-card">
              <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
              <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value">${weather.current.relative_humidity_2m}%</span>
              </div>
          </div>
          <div class="weather-detail-card">
              <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
              <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value">${weather.current.wind_speed_10m} km/h</span>
              </div>
          </div>
          <div class="weather-detail-card">
              <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
              <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value">${weather.current.uv_index}</span>
              </div>
          </div>
          <div class="weather-detail-card">
              <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
              <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">${weather.daily.precipitation_probability_max[0]}%</span>
              </div>
          </div>
      `;
  }

  // 7. رسم الـ Hourly Scroll (24 ساعة)
  if (hourly_scroll) {
    hourly_scroll.innerHTML = "";
    const currentHour = new Date().getHours();
    for (let i = currentHour; i < currentHour + 24; i++) {
      if (!weather.hourly.time[i]) break;
      const date = new Date(weather.hourly.time[i]);
      const hour12 = date.getHours() % 12 || 12;
      const ampm = date.getHours() >= 12 ? "PM" : "AM";
      const hourDetails = getWeatherDetails(weather.hourly.weather_code[i]);

      hourly_scroll.innerHTML += `
              <div class="hourly-item ${i === currentHour ? "now" : ""}">
                  <span class="hourly-time">${
                    i === currentHour ? "Now" : hour12 + " " + ampm
                  }</span>
                  <div class="hourly-icon"><i class="fa-solid ${
                    hourDetails.icon
                  }"></i></div>
                  <span class="hourly-temp">${Math.round(
                    weather.hourly.temperature_2m[i]
                  )}°</span>
              </div>
          `;
    }
  }

  // 8. رسم الـ 7-Day Forecast
  if (forecast_list) {
    forecast_list.innerHTML = "";
    weather.daily.time.forEach((time, i) => {
      const date = new Date(time);
      let dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      const dayDate = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      });
      const dayDetails = getWeatherDetails(weather.daily.weather_code[i]);
      const rainChance = weather.daily.precipitation_probability_max[i];

      if (i === 0) dayName = "Today";

      forecast_list.innerHTML += `
              <div class="forecast-day ${i === 0 ? "today" : ""}">
                  <div class="forecast-day-name">
                      <span class="day-label">${dayName}</span>
                      <span class="day-date">${dayDate}</span>
                  </div>
                  <div class="forecast-icon">
                      <i class="fa-solid ${dayDetails.icon}"></i>
                  </div>
                  <div class="forecast-temps">
                      <span class="temp-max">${Math.round(
                        weather.daily.temperature_2m_max[i]
                      )}°</span>
                      <span class="temp-min">${Math.round(
                        weather.daily.temperature_2m_min[i]
                      )}°</span>
                  </div>
                  <div class="forecast-precip">
                      ${
                        rainChance > 5
                          ? `<i class="fa-solid fa-droplet"></i><span>${rainChance}%</span>`
                          : ""
                      }
                  </div>
              </div>
          `;
    });
  }
}
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const long_week_link = document.getElementById("long-week");
const week_view = document.getElementById("long-weekends-view");
long_week_link.addEventListener("click", function () {
  week_view.classList.add("active");
  long_week_link.classList.add("active");
  dashboardLink.classList.remove("active");
  dashboardView.classList.remove("active");
  event_link.classList.remove("active");
  event_view.classList.remove("active");
  holidaysLink.classList.remove("active");
  holidaysView.classList.remove("active");
  weatherlink.classList.remove("active");
  weatherView.classList.remove("active");
  currency_link.classList.remove("active");
  currency_view.classList.remove("active");
  sunTimes.classList.remove("active");
  sunTimesLink.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
  get_long_weekends();
});

let longWeekends = [];
async function get_long_weekends() {
  if (!selectedCountry) return;

  const year = global_year.value;
  const code = selectedCountry.cca2;
  loading_spinner.classList.remove("hidden");
  try {
    const response = await fetch(
      `https://date.nager.at/api/v3/LongWeekend/${year}/${code}`
    );
    longWeekends = await response.json();
    if (longWeekends) {
      loading_spinner.classList.add("hidden");
      console.log(longWeekends);
      render_long_weekends(longWeekends);
    } else {
      loading_spinner.classList.add("hidden");
      console.log("No long weekends found.");
    }
  } catch (error) {
    console.error("Error fetching long weekends:", error);
  }
}

function render_long_weekends(longWeekends) {
  const long_week_header = document.getElementById("long-week_header");
  const lw_content = document.getElementById("lw-content");

  if (!long_week_header || !selectedCountry) {
    return;
  }
  const countryCode = selectedCountry.cca2.toLowerCase();
  const countryName = selectedCountry.name.common;

  long_week_header.innerHTML = `

  <div class="view-header-icon"><i class="fa-solid fa-umbrella-beach"></i></div>
            <div class="view-header-content">
              <h2>Long Weekend Finder</h2>
              <p>Find holidays near weekends - perfect for planning mini-trips!</p>
            </div>
            <div class="view-header-selection" style="display: flex !important;">
              <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${countryCode}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-year">${global_year.value}</span>
              </div>
            </div>
`;

  lw_content.innerHTML = "";
  longWeekends.map(function (item, index) {
    let start = new Date(item.startDate);
    let d1 = new Date(start);
    let d2 = new Date(start);
    d2.setDate(d2.getDate() + 1);
    let d3 = new Date(start);
    d3.setDate(d3.getDate() + 2);
    let d4 = new Date(start);
    d4.setDate(d4.getDate() + 3);

    lw_content.innerHTML += `
    <div class="lw-card">
      <div class="lw-card-header">
        <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${
          item.dayCount
        } Days</span>
        <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
      </div>
      
      <h3>Long Weekend #${index + 1}</h3>
      <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${start.toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric" }
      )} - 2026</div>
      
      <div class="lw-info-box ${item.needBridgeDay ? "warning" : "success"}">
        <i class="fa-solid ${
          item.needBridgeDay ? "fa-circle-exclamation" : "fa-check-circle"
        }"></i> 
        ${
          item.needBridgeDay
            ? "Needs a bridge day off"
            : "No extra days off needed!"
        }
      </div>

      <div class="lw-days-visual">
        <div class="lw-day"><span class="name">${d1.toLocaleDateString("en", {
          weekday: "short",
        })}</span><span class="num">${d1.getDate()}</span></div>
        <div class="lw-day"><span class="name">${d2.toLocaleDateString("en", {
          weekday: "short",
        })}</span><span class="num">${d2.getDate()}</span></div>
        <div class="lw-day"><span class="name">${d3.toLocaleDateString("en", {
          weekday: "short",
        })}</span><span class="num">${d3.getDate()}</span></div>
        <div class="lw-day"><span class="name">${d4.toLocaleDateString("en", {
          weekday: "short",
        })}</span><span class="num">${d4.getDate()}</span></div>
      </div>
    </div>
  `;
  });
}
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const currency_view = document.getElementById("currency-view");
const currency_link = document.getElementById("currency-link");
currency_link.addEventListener("click", () => {
  currency_view.classList.add("active");
  dashboardView.classList.remove("active");
  event_link.classList.remove("active");
  event_view.classList.remove("active");
  holidaysLink.classList.remove("active");
  holidaysView.classList.remove("active");
  weatherlink.classList.remove("active");
  weatherView.classList.remove("active");
  week_view.classList.remove("active");
  long_week_link.classList.remove("active");
  sunTimes.classList.remove("active");
  sunTimesLink.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
  updateExchangeRates();
});
 selectedCountry = {
  currencies: { USD: { name: "US Dollar" } },
};
async function updateExchangeRates() {
  // 1. تحديد العملة: إذا فيه دولة مختارة خد عملتها، لو مفيش استخدم "USD" كافتراضي
  let currencyCode = "USD";

  if (selectedCountry && selectedCountry.currencies) {
    currencyCode = Object.keys(selectedCountry.currencies)[0];
  }

  console.log("Fetching rates for:", currencyCode);

  try {
    loading_spinner.classList.remove("hidden");

    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/${currencyCode}`
    );
    const exchangeData = await response.json();

    if (exchangeData.result === "success") {
      console.log("Rates fetched:", exchangeData);
      render_currency(exchangeData);
      console.log(selectedCountry);
      console.log(exchangeData);
    }
    if (response.status === 429) {
      alert(
        "لقد تجاوزت عدد الطلبات المسموح بها. يرجى الانتظار دقيقة والمحاولة ثانية."
      );
      dashboardView.classList.add("active");
      dashboardLink.classList.add("active");
      currency_view.classList.remove("active");
      currency_link.classList.remove("active");
      return; // توقف عن التنفيذ
    }
  } catch (error) {
    console.error("خطأ في الاتصال بالـ API:", error);
  } finally {
    loading_spinner.classList.add("hidden");
  }
}
function render_currency(exchangeData) {
  const fromSelect = document.getElementById("currency-from");
  const toSelect = document.getElementById("currency-to");
  const swapBtn = document.getElementById("swap-currencies-btn");
  const cr_result = document.getElementById("currency-result");
  const convert = document.querySelector("#convert-btn");
  const cr_amount = document.querySelector("#currency-amount");
  const codes = Object.keys(exchangeData.conversion_rates);
  const popular_cur = document.getElementById("popular-currencies");

  const currencyNames = new Intl.DisplayNames(["en"], { type: "currency" });


  const optionsHTML = codes
    .map((code) => {
      let fullName = "";
      try {
        fullName = currencyNames.of(code);
      } catch (e) {
        fullName = "";
      }
     
      return `<option value="${code}">${code}${
        fullName ? " - " + fullName : ""
      }</option>`;
    })
    .join("");

  fromSelect.innerHTML = optionsHTML;

  toSelect.innerHTML = optionsHTML;

  fromSelect.value = exchangeData.base_code;

  toSelect.value = "EGP";
  swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
  });
  cr_result.classList.add("hidden");
  convert.addEventListener("click", () => {
    cr_result.classList.remove("hidden");
    // 1. تحويل المدخلات لأرقام وتجهيز سعر الصرف
    const amountValue = parseFloat(cr_amount.value) || 0;
    const fromRate = exchangeData.conversion_rates[fromSelect.value];
    const toRate = exchangeData.conversion_rates[toSelect.value];

   
    // كم يساوي 1 من العملة الأولى مقابل العملة الثانية
    const singleRate = toRate / fromRate;

    // 2. حساب الإجمالي
    const totalResult = amountValue * singleRate;

  
    cr_result.innerHTML = `
        <div class="conversion-display">
            <div class="conversion-from">
                <span class="amount">${amountValue.toLocaleString()}</span>
                <span class="currency-code">${fromSelect.value}</span>
            </div>
            <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
            <div class="conversion-to">
                <span class="amount">${totalResult.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}</span>
                <span class="currency-code">${toSelect.value}</span>
            </div>
        </div>
        <div class="exchange-rate-info">
            <p>1 ${fromSelect.value} = ${singleRate.toFixed(4)} ${
      toSelect.value
    }</p>
            <small>Last updated: ${exchangeData.time_last_update_utc}</small>
        </div>
    `;
  });

  popular_cur.innerHTML = `
  
    <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/eu.png" alt="EUR" class="flag">
                <div class="info"><div class="code">EUR</div><div class="name">Euro</div></div>
                <div class="rate">${exchangeData.conversion_rates.EUR}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/gb.png" alt="GBP" class="flag">
                <div class="info"><div class="code">GBP</div><div class="name">British Pound</div></div>
                <div class="rate">${exchangeData.conversion_rates.GBP}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/eg.png" alt="EGP" class="flag">
                <div class="info"><div class="code">EGP</div><div class="name">Egyptian Pound</div></div>
                <div class="rate">${exchangeData.conversion_rates.EGP}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/ae.png" alt="AED" class="flag">
                <div class="info"><div class="code">AED</div><div class="name">UAE Dirham</div></div>
                <div class="rate">${exchangeData.conversion_rates.AED}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/sa.png" alt="SAR" class="flag">
                <div class="info"><div class="code">SAR</div><div class="name">Saudi Riyal</div></div>
                <div class="rate">${exchangeData.conversion_rates.SAR}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/jp.png" alt="JPY" class="flag">
                <div class="info"><div class="code">JPY</div><div class="name">Japanese Yen</div></div>
                <div class="rate">${exchangeData.conversion_rates.JPY}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/ca.png" alt="CAD" class="flag">
                <div class="info"><div class="code">CAD</div><div class="name">Canadian Dollar</div></div>
                <div class="rate">${exchangeData.conversion_rates.CAD}</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/in.png" alt="INR" class="flag">
                <div class="info"><div class="code">INR</div><div class="name">Indian Rupee</div></div>
                <div class="rate">${exchangeData.conversion_rates.INR}</div>
              </div>
  
  `;
  const popular_currency_card = document.querySelectorAll(
    ".popular-currency-card"
  );
  popular_currency_card.forEach((card) => {
    card.addEventListener("click", () => {
      toSelect.value = card.querySelector(".code").textContent;
      convert.click();
    });
  });
}
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const sunTimes = document.getElementById("sun-times-view");
const sunTimesLink = document.getElementById("sun-times-link");

sunTimesLink.addEventListener("click", () => {
  sunTimes.classList.add("active");
  sunTimesLink.classList.add("active");
  dashboardView.classList.remove("active");
  event_link.classList.remove("active");
  event_view.classList.remove("active");
  holidaysLink.classList.remove("active");
  holidaysView.classList.remove("active");
  weatherlink.classList.remove("active");
  week_view.classList.remove("active");
  long_week_link.classList.remove("active");
  currency_link.classList.remove("active");
  currency_view.classList.remove("active");
  myplans_view.classList.remove("active");
  myplans_link.classList.remove("active");
  getSunTimes();
});
const today = new Date().toISOString().split("T")[0];
const todayName = new Date().toLocaleDateString("en-US", {
  weekday: "long",
});
async function getSunTimes() {
  const [lat, lng] = selectedCountry.latlng;
  loading_spinner.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${today}&formatted=0`
    );
    const suntimes = await response.json();
    console.log(suntimes);
    render_sun_times(suntimes);
    loading_spinner.classList.add("hidden");
  } catch (err) {
    console.log("Error", err);
  }
}
function formatTime(utcTime) {
  const date = new Date(utcTime);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}
function formatDayLength(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return `${hours}h ${minutes}m`;
}

function render_sun_times(sunTimes) {
  const countryName = selectedCountry.name.common;
  const countryCode = selectedCountry.cca2.toLowerCase();
  const capitalName = selectedCountry.capital
    ? selectedCountry.capital[0]
    : "N/A";
  const suntimes_content = document.getElementById("sun-times-content");
  const sunrise = formatTime(sunTimes.results.sunrise);
  const sunset = formatTime(sunTimes.results.sunset);
  const noon = formatTime(sunTimes.results.solar_noon);
  const dawn = formatTime(sunTimes.results.civil_twilight_begin);
  const dusk = formatTime(sunTimes.results.civil_twilight_end);
  const dayLength = formatDayLength(sunTimes.results.day_length);
  const dayPercent = ((sunTimes.results.day_length / 86400) * 100).toFixed(1);
  const nightHours = 24 - sunTimes.results.day_length / 3600;
  const nightStr = `${Math.floor(nightHours)}h ${Math.floor(
    (nightHours % 1) * 60
  )}m`;
  const header = document.getElementById("sun-times-header");
  header.innerHTML = `

    <div class="view-header-icon"><i class="fa-solid fa-sun"></i></div>
            <div class="view-header-content">
              <h2>Sunrise & Sunset Times</h2>
              <p>Plan your activities around golden hour - perfect for photographers</p>
            </div>
            <div class="view-header-selection" style="display: flex !important;">
              <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${countryCode}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-city">${capitalName}</span>
              </div>
            </div>

`;
  suntimes_content.innerHTML = `
   <div class="sun-main-card">
              <div class="sun-main-header">
                <div class="sun-location">
                  <h2><i class="fa-solid fa-location-dot"></i>${capitalName}</h2>
                  <p>Sun times for your selected location</p>
                </div>
                <div class="sun-date-display">
                  <div class="date">${today}</div>
                  <div class="day">${todayName}</div>
                </div>
              </div>
              
              <div class="sun-times-grid">
                <div class="sun-time-card dawn">
                  <div class="icon"><i class="fa-solid fa-moon"></i></div>
                  <div class="label">Dawn</div>
                  <div class="time">${dawn}</div>
                  <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card sunrise">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Sunrise</div>
                  <div class="time">${sunrise}</div>
                  <div class="sub-label">Golden Hour Start</div>
                </div>
                <div class="sun-time-card noon">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Solar Noon</div>
                  <div class="time">${noon}</div>
                  <div class="sub-label">Sun at Highest</div>
                </div>
                <div class="sun-time-card sunset">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Sunset</div>
                  <div class="time">${sunset}</div>
                  <div class="sub-label">Golden Hour End</div>
                </div>
                <div class="sun-time-card dusk">
                  <div class="icon"><i class="fa-solid fa-moon"></i></div>
                  <div class="label">Dusk</div>
                  <div class="time">${dusk}</div>
                  <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card daylight">
                  <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                  <div class="label">Day Length</div>
                  <div class="time">${dayLength}</div>
                  <div class="sub-label">Total Daylight</div>
                </div>
              </div>
            </div>
            
            <div class="day-length-card">
              <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
              <div class="day-progress">
                <div class="day-progress-bar">
                  <div class="day-progress-fill" style="width: ${dayPercent}%"></div>
                </div>
              </div>
              <div class="day-length-stats">
                <div class="day-stat">
                  <div class="value">${dayLength}</div>
                  <div class="label">Daylight</div>
                </div>
                <div class="day-stat">
                  <div class="value">${dayPercent}%</div>
                  <div class="label">of 24 Hours</div>
                </div>
                <div class="day-stat">
                  <div class="value">${nightStr}</div>
                  <div class="label">Darkness</div>
                </div>
              </div>
            </div>
`;
}
// +++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++
const myplans_view = document.getElementById("my-plans-view");
const myplans_link = document.getElementById("my-plans-link");

myplans_link.addEventListener("click", () => {
  // إخفاء كل شيء وإظهار الماي بلانز
  const allViews = [
    dashboardView,
    event_view,
    holidaysView,
    weatherView,
    week_view,
    currency_view,
    sunTimes,
    myplans_view,
  ];
  const allLinks = [
    dashboardLink,
    event_link,
    holidaysLink,
    weatherlink,
    long_week_link,
    currency_link,
    sunTimesLink,
    myplans_link,
  ];

  allViews.forEach((v) => v?.classList.remove("active"));
  allLinks.forEach((l) => l?.classList.remove("active"));

  myplans_view.classList.add("active");
  myplans_link.classList.add("active");
});

function addToPlans(type, title, date, info) {
  const plansContent = document.getElementById("plans-content");
  if (!plansContent) return;

  // 1. مسح الـ empty-state لو موجودة
  const emptyState = plansContent.querySelector(".empty-state");
  if (emptyState) {
    plansContent.innerHTML = "";
  }

  const cardKey = (title + date).replace(/\s+/g, "").toLowerCase();
  const existingPlanCards = plansContent.querySelectorAll(".plan-card");

  for (let card of existingPlanCards) {
    const existingTitle = card.querySelector("h4")?.textContent.trim();
    const existingDate = card.querySelector(".plan-card-details div")?.textContent.trim();
    
    // إذا تطابق العنوان والتاريخ في نفس الوقت
    if (existingTitle === title.trim() && existingDate === date.trim()) {
      toastwarning("Already saved!");
      return false; 
    }
  }
  let planId = Date.now();

  const typeClass = type.toLowerCase().replace(/[- ]/g, "");

  const displayType = type.includes("-")
    ? type
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : type.charAt(0).toUpperCase() + type.slice(1);
  const filterType = type.replace(/-/g, "");

  const cardHTML = `
    <div class="plan-card" id="plan-${planId}" data-type="${filterType}">
        <span class="plan-card-type ${typeClass}">${displayType}</span>
        <div class="plan-card-content">
            <h4>${title}</h4>
            <div class="plan-card-details">
                <div><i class="fa-regular fa-calendar"></i> ${date}</div>
                <div><i class="fa-solid fa-circle-info"></i> ${info}</div>
            </div>
            <div class="plan-card-actions">
                <button class="btn-plan-remove" onclick="removePlan(${planId})">
                    <i class="fa-solid fa-trash"></i> Remove
                </button>
            </div>
        </div>
    </div>
  `;
  showToast("Saved to My Plans!");

  plansContent.insertAdjacentHTML("beforeend", cardHTML);

  const all_plans = document.getElementById("filter-all-count");
  all_plans.innerHTML = parseInt(all_plans.innerHTML) + 1;
  if (type === "holiday") {
    const all_holidays = document.getElementById("filter-holiday-count");
    all_holidays.innerHTML = parseInt(all_holidays.innerHTML || 0) + 1;
  }

  if (type === "event") {
    const all_events = document.getElementById("filter-event-count");
    all_events.innerHTML = parseInt(all_events.innerHTML || 0) + 1;
  }

  if (type === "long-weekend") {
    const all_lw = document.getElementById("filter-lw-count");
    all_lw.innerHTML = parseInt(all_lw.innerHTML || 0) + 1;
  }
  const nav_plans = document.getElementById("plans-count");
  if (all_plans.innerHTML > 0) {
    nav_plans.classList.remove("hidden");
    nav_plans.innerHTML = parseInt(nav_plans.innerHTML) + 1;
  }
  const stat_saved = document.getElementById("stat-saved");
  if (stat_saved) {
    stat_saved.innerHTML = parseInt(stat_saved.innerHTML) + 1;
  }

  localStorage.setItem(
    `plan-${planId}`,
    JSON.stringify({
      type,
      title,
      date,
    })
  );
}

document.addEventListener("click", (e) => {
  // Save Holiday
  if (
    e.target.closest(".holiday-action-btn") &&
    e.target.closest(".holiday-card")
  ) {
    const btn = e.target.closest(".holiday-action-btn");
    const card = btn.closest(".holiday-card");
    const name = card.querySelector("h3").textContent;
    const date =
      card.querySelector(".day").textContent +
      " " +
      card.querySelector(".month").textContent;
    addToPlans("holiday", name, date, name);
    btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    btn.classList.add("saved");
    
  }

  // Save Event
  if (e.target.closest(".event-card-save") || e.target.closest(".btn-event")) {
    const btn =
      e.target.closest(".event-card-save") || e.target.closest(".btn-event");
    const card = btn.closest(".event-card");
    if (card) {
      const name = card.querySelector("h3").textContent;
      const infoDivs = card.querySelectorAll(".event-card-info div");
      const date = infoDivs[0].textContent.trim();
      const venue = infoDivs[1].textContent.trim();
      addToPlans("event", name, date, venue);
      btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      btn.classList.add("saved");
     
    }
  }
  if (e.target.closest(".lw-card .holiday-action-btn")) {
    const btn = e.target.closest(".holiday-action-btn");
    const card = btn.closest(".lw-card");

    if (card) {
      const title = card.querySelector("h3").textContent;

      const range = card.querySelector(".lw-dates").textContent.trim();

      const info = card.querySelector(".lw-info-box").textContent.trim();

      addToPlans("long-weekend", title, range, info);

      btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      btn.classList.add("saved");
      
    }
  }
});
function removePlan(id) {
  Swal.fire({
    title: "Remove Plan?",
    text: "Are you sure you want to remove this plan?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#5A687D",
    confirmButtonText: "Yes, remove it!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: "Removed!",
        text: "The plan has been removed.",
        icon: "success",
      });
      const plansContent = document.getElementById("plans-content");

      const planElement = document.getElementById(`plan-${id}`);
      if (!planElement) return;

      // نقرأ الداتا من localStorage
      const stored = localStorage.getItem(`plan-${id}`);
      let planType = null;

      if (stored) {
        try {
          planType = JSON.parse(stored).type;
        } catch (e) {}
      }

      // نشيل الكارت
      planElement.remove();

      // عداد الكل
      const all_plans = document.getElementById("filter-all-count");
      all_plans.innerHTML = Math.max(0, parseInt(all_plans.innerHTML) - 1);
      const stat_saved = document.getElementById("stat-saved");
      if (stat_saved) {
        stat_saved.innerHTML = parseInt(stat_saved.innerHTML) - 1;
      }

      // عداد الناف
      const nav_plans = document.getElementById("plans-count");
      nav_plans.innerHTML = Math.max(0, parseInt(nav_plans.innerHTML) - 1);
      if (nav_plans.innerHTML <= 0) {
        nav_plans.classList.add("hidden");
      }

      // عدادات الأنواع
      if (planType === "holiday") {
        const el = document.getElementById("filter-holiday-count");
        el.innerHTML = Math.max(0, parseInt(el.innerHTML) - 1);
      }

      if (planType === "event") {
        const el = document.getElementById("filter-event-count");
        el.innerHTML = Math.max(0, parseInt(el.innerHTML) - 1);
      }

      if (planType === "long-weekend") {
        const el = document.getElementById("filter-lw-count");
        el.innerHTML = Math.max(0, parseInt(el.innerHTML) - 1);
      }
      if (all_plans.innerHTML <= 0) {
        plansContent.innerHTML = `
      <div class="empty-state">
                  <div class="empty-icon">
                    <i class="fa-solid fa-heart-crack"></i>
                  </div>
                  <h3>No Saved Plans Yet</h3>
                  <p>
                    Start exploring and save holidays, events, or long weekends
                    you like!
                  </p>
                  <button class="btn-primary" id="start-exploring-btn">
                    <i class="fa-solid fa-compass"></i> Start Exploring
                  </button>
                </div>
      `;
      }
      // نشيل من التخزين
      localStorage.removeItem(`plan-${id}`);
    }
  });
}
window.removePlan = removePlan;
function clearAllPlans() {
  const plansContent = document.getElementById("plans-content");
  const allPlans = document.querySelectorAll(".plan-card");

  allPlans.forEach((plan) => {
    const id = plan.id.replace("plan-", "");
    localStorage.removeItem(`plan-${id}`);
    plan.remove();
  });

  // تصفير العدادات
  document.getElementById("filter-all-count").innerHTML = 0;
  document.getElementById("plans-count").innerHTML = 0;
  document.getElementById("plans-count").classList.add("hidden");

  const stat_saved = document.getElementById("stat-saved");
  if (stat_saved) stat_saved.innerHTML = 0;

  ["holiday", "event", "lw"].forEach((type) => {
    const el = document.getElementById(`filter-${type}-count`);
    if (el) el.innerHTML = 0;
  });

  // Empty state
  plansContent.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">
        <i class="fa-solid fa-heart-crack"></i>
      </div>
      <h3>No Saved Plans Yet</h3>
      <p>
        Start exploring and save holidays, events, or long weekends you like!
      </p>
      <button class="btn-primary" id="start-exploring-btn">
        <i class="fa-solid fa-compass"></i> Start Exploring
      </button>
    </div>
  `;
}
document
  .getElementById("clear-all-plans-btn")
  .addEventListener("click", function () {
    Swal.fire({
      title: "Clear All Plans?",
      text: "This will permanently delete all your saved plans. This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#5A687D",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Cleared!",
          text: "All your plans have been removed.",
          icon: "success",
        });
        clearAllPlans();
      }
    });
  });

function filterPlans() {
  const filterButtons = document.querySelectorAll(".plan-filter"); 

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterValue = btn.getAttribute("data-filter"); 
      const cards = document.querySelectorAll(".plan-card");

      // إزالة active من كل الأزرار
      filterButtons.forEach((b) => b.classList.remove("active"));
      // إضافة active للزر الحالي
      btn.classList.add("active");

      cards.forEach((card) => {
        const cardType = card.getAttribute("data-type");
        if (filterValue === "all" || cardType === filterValue) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

filterPlans();
function loadPlansFromStorage() {
  const plansContent = document.getElementById("plans-content");
  if (!plansContent) return;

  // ننظف المحتوى الأول
  plansContent.innerHTML = "";

 
  Object.keys(localStorage)
    .filter((key) => key.startsWith("plan-"))
    .forEach((key) => {
      const plan = JSON.parse(localStorage.getItem(key));
      if (!plan) return;

      const planId = key.replace("plan-", "");
      const typeClass = plan.type.toLowerCase().replace(/[- ]/g, "");
      const displayType = plan.type.includes("-")
        ? plan.type
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
        : plan.type.charAt(0).toUpperCase() + plan.type.slice(1);
      const filterType =
        plan.type === "long-weekend" ? "longweekend" : plan.type;

      const cardHTML = `
        <div class="plan-card" id="plan-${planId}" data-type="${filterType}">
            <span class="plan-card-type ${typeClass}">${displayType}</span>
            <div class="plan-card-content">
                <h4>${plan.title}</h4>
                <div class="plan-card-details">
                    <div><i class="fa-regular fa-calendar"></i> ${
                      plan.date
                    }</div>
                    <div><i class="fa-solid fa-circle-info"></i> ${
                      plan.info || plan.title
                    }</div>
                </div>
                <div class="plan-card-actions">
                    <button class="btn-plan-remove" onclick="removePlan(${planId})">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </div>
      `;

      plansContent.insertAdjacentHTML("beforeend", cardHTML);
    });

  // بعد ما نرسم كل البلانس، حدث الـ counters
  updateCounters();
}

function updateCounters() {
  const all_plans = document.getElementById("filter-all-count");
  const all_holidays = document.getElementById("filter-holiday-count");
  const all_events = document.getElementById("filter-event-count");
  const all_lw = document.getElementById("filter-lw-count");
  const nav_plans = document.getElementById("plans-count");
  const stat_saved = document.getElementById("stat-saved");
  const plansContent = document.getElementById("plans-content");

  
  const cards = document.querySelectorAll(".plan-card");
  let holidayCount = 0,
    eventCount = 0,
    lwCount = 0;

  cards.forEach((card) => {
    const type = card.getAttribute("data-type");
    if (type === "holiday") holidayCount++;
    else if (type === "event") eventCount++;
    else if (type === "longweekend") lwCount++;
  });

  all_plans.innerHTML = cards.length;
  all_holidays.innerHTML = holidayCount;
  all_events.innerHTML = eventCount;
  all_lw.innerHTML = lwCount;
  nav_plans.innerHTML = cards.length;
  stat_saved.innerHTML = cards.length;

  if (cards.length > 0) nav_plans.classList.remove("hidden");
  else nav_plans.classList.add("hidden");
  if (cards.length === 0) {
    plansContent.innerHTML = `
    <div class="empty-state">
                <div class="empty-icon">
                  <i class="fa-solid fa-heart-crack"></i>
                </div>
                <h3>No Saved Plans Yet</h3>
                <p>
                  Start exploring and save holidays, events, or long weekends
                  you like!
                </p>
                <button class="btn-primary" id="start-exploring-btn">
                  <i class="fa-solid fa-compass"></i> Start Exploring
                </button>
              </div>
    `;
  }
}
/**
 * دالة لتحديث قائمة المدن بالعاصمة الخاصة بالدولة المختارة
 * تعتمد على المتغير العالمي selectedCountry
 */
function updateCityToCapital() {
  const citySelect = document.getElementById("global-city");
  
  // التأكد من وجود العنصر في الصفحة أولاً
  if (!citySelect) return;

  // التحقق من أن هناك دولة مختارة وأنها تحتوي على حقل العاصمة (capital)
  if (selectedCountry && selectedCountry.capital) {
    const capital = selectedCountry.capital;

    // تحديث محتوى السليكت ليحتوي على العاصمة فقط ويجعلها مختارة تلقائياً
    citySelect.innerHTML = `
      <option value="${capital}" selected>${capital}</option>
    `;
    
    console.log(`City updated to capital: ${capital}`);
  } else {
    // في حالة عدم اختيار دولة أو عدم وجود عاصمة في البيانات
    citySelect.innerHTML = `
      <option value="" selected disabled>Select Country First</option>
    `;
  }
}