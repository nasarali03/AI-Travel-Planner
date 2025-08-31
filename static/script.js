// AI Travel Planning Bot - JavaScript

// DOM Elements
const travelForm = document.getElementById("travel-form");
const generateBtn = document.getElementById("generate-btn");
const loadingOverlay = document.getElementById("loading-overlay");
const resultsSection = document.getElementById("results");
const itineraryOutput = document.getElementById("itinerary-output");

// Form elements
const destinationInput = document.getElementById("destination");
const daysInput = document.getElementById("days");
const budgetSelect = document.getElementById("budget");
const preferencesTextarea = document.getElementById("preferences");

// Navigation
function scrollToPlanner() {
  document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
}

// Update active navigation link
function updateActiveNav() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// Initialize navigation
updateActiveNav();

// Form validation
function validateForm() {
  const destination = destinationInput.value.trim();
  const days = parseInt(daysInput.value);
  const budget = budgetSelect.value;

  if (!destination) {
    showError("Please enter a destination");
    return false;
  }

  if (!days || days < 1 || days > 30) {
    showError("Please enter a valid number of days (1-30)");
    return false;
  }

  if (!budget) {
    showError("Please select a budget level");
    return false;
  }

  return true;
}

// Show error message
function showError(message) {
  // Create or update error element
  let errorElement = document.querySelector(".form-error");
  if (!errorElement) {
    errorElement = document.createElement("div");
    errorElement.className = "form-error";
    errorElement.style.cssText = `
            background: #f44336;
            color: white;
            padding: 1rem;
            border-radius: 10px;
            margin-bottom: 1rem;
            text-align: center;
            font-weight: 500;
        `;
    travelForm.insertBefore(errorElement, travelForm.firstChild);
  }

  errorElement.textContent = message;
  errorElement.scrollIntoView({ behavior: "smooth", block: "center" });

  // Remove error after 5 seconds
  setTimeout(() => {
    if (errorElement.parentNode) {
      errorElement.remove();
    }
  }, 5000);
}

// Show success message
function showSuccess(message) {
  const successElement = document.createElement("div");
  successElement.className = "form-success";
  successElement.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 1rem;
        border-radius: 10px;
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 500;
    `;
  successElement.textContent = message;

  resultsSection.insertBefore(successElement, resultsSection.firstChild);

  // Remove success message after 5 seconds
  setTimeout(() => {
    if (successElement.parentNode) {
      successElement.remove();
    }
  }, 5000);
}

// Show loading state
function showLoading() {
  loadingOverlay.style.display = "flex";
  generateBtn.disabled = true;
  generateBtn.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> Generating...';
}

// Hide loading state
function hideLoading() {
  loadingOverlay.style.display = "none";
  generateBtn.disabled = false;
  generateBtn.innerHTML =
    '<i class="fas fa-magic"></i> <span>Generate My Itinerary</span>';
}

// Format itinerary text with markdown support
function formatItinerary(text) {
  // First, handle markdown formatting
  let formattedText = text
    // Bold text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    // Italic text
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    // Headers with ###
    .replace(/^### (.*$)/gm, '<h4 class="section-header">$1</h4>')
    // Headers with ##
    .replace(/^## (.*$)/gm, '<h3 class="main-header">$1</h3>')
    // Headers with #
    .replace(/^# (.*$)/gm, '<h2 class="title-header">$1</h2>');

  // Split by lines and process each line
  const lines = formattedText.split("\n");
  let formattedHtml = "";
  let currentDestination = "";

  lines.forEach((line) => {
    line = line.trim();
    if (!line) {
      formattedHtml += "<br>";
      return;
    }

    // Extract destination from title
    if (line.includes("Travel Itinerary") && line.includes("for")) {
      const destinationMatch = line.match(/for\s+([^,\n]+)/);
      if (destinationMatch) {
        currentDestination = destinationMatch[1].trim();
      }
    }

    // Day headers (e.g., "Day 1: Arrival and City Orientation")
    if (line.match(/^Day \d+:/)) {
      formattedHtml += `<h3 class="day-header">${line}</h3>`;
    }
    // Activity items (starting with -)
    else if (line.startsWith("-")) {
      const activityText = line.substring(1).trim();
      // Check if activity contains location information in parentheses
      const locationMatch = activityText.match(/\(([^)]+)\)$/);
      const location = locationMatch ? locationMatch[1] : "";

      formattedHtml += `<div class="activity-item" data-location="${location}" data-destination="${currentDestination}">
                <i class="fas fa-map-marker-alt activity-icon"></i>
                <span class="activity-text">${activityText}</span>

            </div>`;
    }
    // Title or main header
    else if (
      line.includes("Travel Itinerary") ||
      line.includes("Budget:") ||
      line.includes("Preferences:")
    ) {
      formattedHtml += `<div class="itinerary-header">${line}</div>`;
    }
    // Regular text (already processed for markdown)
    else {
      formattedHtml += `<p class="itinerary-text">${line}</p>`;
    }
  });

  return formattedHtml;
}

// Generate itinerary
async function generateItinerary(formData) {
  try {
    const response = await fetch("/generate-itinerary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Failed to generate itinerary");
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Network error occurred");
  }
}

// Display results
function displayResults(data) {
  if (data.success) {
    const formattedItinerary = formatItinerary(data.itinerary);
    itineraryOutput.innerHTML = formattedItinerary;

    // Show results section first
    resultsSection.style.display = "block";

    resultsSection.scrollIntoView({ behavior: "smooth" });

    // Show success message
    if (data.message) {
      showSuccess(data.message);
    }
  } else {
    showError(data.message || "Failed to generate itinerary");
  }
}

// Reset form
function resetForm() {
  travelForm.reset();
  resultsSection.style.display = "none";

  // Remove any error messages
  const errorElement = document.querySelector(".form-error");
  if (errorElement) {
    errorElement.remove();
  }

  // Clear itinerary output
  itineraryOutput.innerHTML = "";

  // Scroll to planner
  scrollToPlanner();
}

// Handle form submission
travelForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Remove previous error messages
  const errorElement = document.querySelector(".form-error");
  if (errorElement) {
    errorElement.remove();
  }

  // Validate form
  if (!validateForm()) {
    return;
  }

  // Prepare form data
  const formData = {
    destination: destinationInput.value.trim(),
    days: parseInt(daysInput.value),
    budget: budgetSelect.value,
    preferences: preferencesTextarea.value.trim() || "general sightseeing",
  };

  // Show loading
  showLoading();

  try {
    const result = await generateItinerary(formData);
    displayResults(result);
  } catch (error) {
    showError(error.message);
    console.error("Error:", error);
  } finally {
    hideLoading();
  }
});

// Add click handlers for navigation
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Add destination suggestions (optional enhancement)
const popularDestinations = [
  "Paris, France",
  "Tokyo, Japan",
  "New York, USA",
  "London, UK",
  "Rome, Italy",
  "Barcelona, Spain",
  "Amsterdam, Netherlands",
  "Istanbul, Turkey",
  "Bangkok, Thailand",
  "Sydney, Australia",
  "Dubai, UAE",
  "Singapore",
  "Berlin, Germany",
  "Prague, Czech Republic",
];

// Add autocomplete functionality to destination input
function setupDestinationAutocomplete() {
  const datalist = document.createElement("datalist");
  datalist.id = "destinations";

  popularDestinations.forEach((destination) => {
    const option = document.createElement("option");
    option.value = destination;
    datalist.appendChild(option);
  });

  document.body.appendChild(datalist);
  destinationInput.setAttribute("list", "destinations");
}

// Initialize autocomplete
setupDestinationAutocomplete();

// Function to add location markers to map from itinerary
async function addLocationMarkersToMap(map, destination) {
  try {
    // Extract locations from the itinerary text
    const itineraryElement = document.getElementById("itinerary-result");
    if (!itineraryElement) return;

    const itineraryText =
      itineraryElement.textContent || itineraryElement.innerText;
    const locations = extractLocationsFromText(itineraryText, destination);

    console.log(`Found ${locations.length} locations to map:`, locations);

    const locationPromises = [];

    locations.forEach((location) => {
      if (location && location.trim()) {
        const searchQuery = location.includes(destination)
          ? location
          : `${location}, ${destination}`;
        locationPromises.push(
          fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
              searchQuery
            )}&limit=1`
          )
            .then((response) => response.json())
            .then((data) => ({ location, searchQuery, data }))
            .catch((error) => ({ location, searchQuery, error }))
        );
      }
    });

    const results = await Promise.all(locationPromises);

    results.forEach(({ location, searchQuery, data, error }) => {
      if (!error && data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);

        if (!isNaN(lat) && !isNaN(lon)) {
          // Create custom marker icon
          const marker = L.marker([lat, lon], {
            icon: L.divIcon({
              className: "custom-marker",
              html: '<i class="fas fa-map-pin"></i>',
              iconSize: [20, 20],
              iconAnchor: [10, 20],
            }),
          });

          marker
            .addTo(map)
            .bindPopup(`<strong>${location}</strong><br/>${searchQuery}`);

          // Store marker reference
          window.mapMarkers.push(marker);
        }
      }
    });

    // Fit map to show all markers
    if (window.mapMarkers.length > 0) {
      const group = new L.featureGroup(window.mapMarkers);
      map.fitBounds(group.getBounds().pad(0.1));
    }
  } catch (error) {
    console.error("Error adding location markers:", error);
  }
}

// Function to extract locations from itinerary text
function extractLocationsFromText(text, destination) {
  const locations = new Set();

  // Pattern 1: **Location Name** (formatted locations)
  const boldLocationPattern = /\*\*([^*]+)\*\*/g;
  let match;
  while ((match = boldLocationPattern.exec(text)) !== null) {
    const location = match[1].trim();
    if (
      location &&
      !location.includes("Day ") &&
      !location.includes("Budget") &&
      !location.includes("Cost")
    ) {
      locations.add(location);
    }
  }

  // Pattern 2: Location: Specific Place Name (location markers in text)
  const locationPattern = /Location:\s*([^(\n]+?)(?:\s*\([^)]*\))?(?:\n|$)/g;
  while ((match = locationPattern.exec(text)) !== null) {
    const location = match[1].trim();
    if (location) {
      locations.add(location);
    }
  }

  // Pattern 3: Places in parentheses like (Montmartre, 18th Arrondissement, Paris...)
  const parenthesesPattern =
    /\(([^)]+(?:District|Arrondissement|Quarter|Area|Neighborhood)[^)]*)\)/g;
  while ((match = parenthesesPattern.exec(text)) !== null) {
    const location = match[1].split(",")[0].trim(); // Take the first part before comma
    if (location && location.length > 2) {
      locations.add(location);
    }
  }

  // Pattern 4: Named places that are clearly locations (museums, landmarks, etc.)
  const landmarkPattern =
    /(Museum|Temple|Palace|Cathedral|Shrine|Tower|Bridge|Gardens?|Park|Gallery|Market|Square|Plaza|Center|District)\b[^.]*?(?=\s*\(|\.|\n|,)/g;
  while ((match = landmarkPattern.exec(text)) !== null) {
    const location = match[0].trim();
    if (location && location.length > 5 && !location.includes("Day ")) {
      locations.add(location);
    }
  }

  // Filter out generic terms and convert to array
  const filteredLocations = Array.from(locations).filter((loc) => {
    const lower = loc.toLowerCase();
    return (
      !lower.includes("budget") &&
      !lower.includes("cost") &&
      !lower.includes("day ") &&
      !lower.includes("itinerary") &&
      !lower.includes("per person") &&
      !lower.includes("approx") &&
      loc.length > 3
    );
  });

  console.log(
    "All extracted locations before filtering:",
    Array.from(locations)
  );
  console.log("Filtered locations:", filteredLocations);

  // Limit to top 15 most relevant locations to avoid overcrowding
  return filteredLocations.slice(0, 15);
}

// Add main destination map to results
function addMainDestinationMap(itineraryText) {
  // Extract destination from itinerary
  const destinationMatch = itineraryText.match(/for\s+([^,\n]+)/);
  const destination = destinationMatch ? destinationMatch[1].trim() : "Unknown";

  // Create map container
  const mapContainer = document.createElement("div");
  mapContainer.className = "main-destination-map";
  mapContainer.innerHTML = `
    <div class="map-header">
      <h3><i class="fas fa-map-marked-alt"></i> ${destination} Map</h3>
      <button onclick="toggleMapSize(this)" class="map-toggle-btn" title="Toggle map size">
        <i class="fas fa-expand"></i>
      </button>
    </div>
    <div id="main-leaflet-map" class="main-map-container"></div>
    <div class="map-controls">
      <button onclick="openDestinationInGoogleMaps('${destination}')" class="google-maps-btn">
        <i class="fas fa-external-link-alt"></i>
        Open in Google Maps
      </button>
    </div>
  `;

  // Add map after itinerary
  itineraryOutput.appendChild(mapContainer);

  // Initialize the map with delay to ensure DOM is ready
  setTimeout(() => {
    initMainMap(destination);
  }, 2000);
}

// Initialize main destination map with Leaflet and markers
async function initMainMap(destination) {
  try {
    const mapContainer = document.getElementById("main-leaflet-map");
    if (!mapContainer) return;

    // Clear existing content
    mapContainer.innerHTML = "";

    // Check if Leaflet is available
    if (typeof L === "undefined") {
      showMainMapFallback(destination);
      return;
    }

    // Get destination coordinates
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        destination
      )}&limit=1`
    );
    const data = await response.json();

    if (data && data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);

      // Initialize map
      const map = L.map("main-leaflet-map").setView([lat, lon], 12);

      // Add tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      // Add main destination marker
      L.marker([lat, lon])
        .addTo(map)
        .bindPopup(`<strong>${destination}</strong><br/>Main destination`)
        .openPopup();

      // Store map reference
      window.mainTravelMap = map;
      window.mapMarkers = [];

      // Add location markers from itinerary
      addLocationMarkersToMap(map, destination);
    } else {
      showMainMapFallback(destination);
    }
  } catch (error) {
    console.error("Error loading main map:", error);
    showMainMapFallback(destination);
  }
}

function showMainMapFallback(destination) {
  const mapContainer = document.getElementById("main-leaflet-map");
  if (mapContainer) {
    mapContainer.innerHTML = `
      <div class="map-fallback">
        <i class="fas fa-map-marked-alt"></i>
        <h3>${destination}</h3>
        <p>Interactive map for your destination</p>
        <button onclick="openDestinationInGoogleMaps('${destination}')" class="fallback-maps-btn">
          <i class="fas fa-external-link-alt"></i>
          Open in Google Maps
        </button>
      </div>
    `;
  }
}

function toggleMapSize(button) {
  const mapContainer = button.closest(".main-destination-map");
  const icon = button.querySelector("i");

  if (mapContainer.classList.contains("expanded")) {
    mapContainer.classList.remove("expanded");
    icon.className = "fas fa-expand";
    button.title = "Expand map";
  } else {
    mapContainer.classList.add("expanded");
    icon.className = "fas fa-compress";
    button.title = "Compress map";
  }

  // Refresh map size after animation
  setTimeout(() => {
    if (window.mainTravelMap) {
      window.mainTravelMap.invalidateSize();
    }
  }, 300);
}

// Make function globally available
window.toggleMapSize = toggleMapSize;

function openDestinationInGoogleMaps(destination) {
  const url = `https://www.google.com/maps/search/${encodeURIComponent(
    destination
  )}`;
  window.open(url, "_blank");
}

// Make function globally available
window.openDestinationInGoogleMaps = openDestinationInGoogleMaps;

// Map functionality
function showLocation(location, destination) {
  // Create map modal if it doesn't exist
  let mapModal = document.getElementById("map-modal");
  if (!mapModal) {
    mapModal = createMapModal();
  }

  // Show modal
  mapModal.style.display = "flex";

  // Update modal title
  const modalTitle = mapModal.querySelector(".map-modal-title");
  modalTitle.textContent = location || destination;

  // Load Google Maps
  loadGoogleMap(location, destination);
}

// Make function globally available
window.showLocation = showLocation;

function createMapModal() {
  const modal = document.createElement("div");
  modal.id = "map-modal";
  modal.className = "map-modal";
  modal.innerHTML = `
    <div class="map-modal-content">
      <div class="map-modal-header">
        <h3 class="map-modal-title">Location</h3>
        <button class="map-modal-close" onclick="closeMapModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div id="map-container" class="map-container">
        <div class="map-loading">
          <i class="fas fa-spinner fa-spin"></i>
          <p>Loading map...</p>
        </div>
      </div>
      <div class="map-modal-footer">
        <button onclick="openInGoogleMaps()" class="open-google-maps-btn">
          <i class="fas fa-external-link-alt"></i>
          Open in Google Maps
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  return modal;
}

function closeMapModal() {
  const mapModal = document.getElementById("map-modal");
  if (mapModal) {
    mapModal.style.display = "none";
  }
}

// Make function globally available
window.closeMapModal = closeMapModal;

let currentMapLocation = "";

function loadGoogleMap(location, destination) {
  const searchQuery = location ? `${location}, ${destination}` : destination;
  currentMapLocation = searchQuery;

  const mapContainer = document.getElementById("map-container");
  const encodedQuery = encodeURIComponent(searchQuery);

  mapContainer.innerHTML = `
    <iframe
      width="100%"
      height="400"
      style="border:0"
      loading="lazy"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
      src="https://maps.google.com/maps?q=${encodedQuery}&output=embed&z=14">
    </iframe>
  `;
}

async function initLeafletMap(searchQuery) {
  try {
    // Geocode the location using Nominatim (free service)
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        searchQuery
      )}&limit=1`
    );
    const data = await response.json();

    if (data && data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);

      // Initialize Leaflet map
      const map = L.map("leaflet-map").setView([lat, lon], 13);

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      // Add marker
      L.marker([lat, lon]).addTo(map).bindPopup(searchQuery).openPopup();
    } else {
      // Fallback: show world map
      showMapFallback();
    }
  } catch (error) {
    console.error("Error loading map:", error);
    showMapFallback();
  }
}

function showMapFallback() {
  const mapContainer = document.getElementById("map-container");
  mapContainer.innerHTML = `
    <div class="map-fallback">
      <i class="fas fa-map-marked-alt"></i>
      <h3>Map View</h3>
      <p>Location: ${currentMapLocation}</p>
      <button onclick="openInGoogleMaps()" class="fallback-maps-btn">
        <i class="fas fa-external-link-alt"></i>
        View in Google Maps
      </button>
    </div>
  `;
}

function openInGoogleMaps() {
  const url = `https://www.google.com/maps/search/${encodeURIComponent(
    currentMapLocation
  )}`;
  window.open(url, "_blank");
}

// Make function globally available
window.openInGoogleMaps = openInGoogleMaps;

// Close modal when clicking outside
document.addEventListener("click", (e) => {
  const mapModal = document.getElementById("map-modal");
  if (mapModal && e.target === mapModal) {
    closeMapModal();
  }
});

// Add CSS styles for formatted itinerary and map modal
const itineraryStyles = `
<style>
.day-header {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    margin: 1.5rem 0 1rem 0;
    font-size: 1.3rem;
    font-weight: 600;
}

.activity-item {
    display: flex;
    align-items: flex-start;
    gap: 0.8rem;
    padding: 0.8rem 1rem;
    border-left: 3px solid var(--secondary-color);
    margin: 0.5rem 0;
    background: rgba(226, 216, 165, 0.1);
    border-radius: 0 8px 8px 0;
    position: relative;
}

.activity-text {
    flex: 1;
}

.activity-icon {
    color: var(--primary-color);
    margin-top: 0.2rem;
    font-size: 0.9rem;
}

.custom-marker {
    background: #E1A36F;
    color: white;
    border: 2px solid white;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    box-shadow: 0 3px 8px rgba(0,0,0,0.4);
    transition: all 0.3s ease;
}

.custom-marker:hover {
    transform: scale(1.2);
    background: #E2D8A5;
    color: #577E89;
}

.map-btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 0.3rem 0.6rem;
    border-radius: 5px;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.3s ease;
    margin-left: 0.5rem;
}

.map-btn:hover {
    background: var(--secondary-color);
    color: var(--text-color);
    transform: translateY(-1px);
}

.itinerary-header {
    background: var(--secondary-color);
    color: var(--text-color);
    padding: 1rem;
    border-radius: 10px;
    margin: 1rem 0;
    font-weight: 600;
    text-align: center;
}

.itinerary-text {
    margin: 0.8rem 0;
    color: var(--text-color);
}

.itinerary-text strong {
    color: var(--primary-color);
    font-weight: 600;
}

.itinerary-text em {
    color: var(--secondary-color);
    font-style: italic;
}

.section-header {
    color: var(--primary-color);
    font-size: 1.1rem;
    margin: 1rem 0 0.5rem 0;
    border-bottom: 2px solid var(--secondary-color);
    padding-bottom: 0.3rem;
}

.main-header {
    color: var(--text-color);
    font-size: 1.4rem;
    margin: 1.5rem 0 1rem 0;
}

.title-header {
    color: var(--primary-color);
    font-size: 1.6rem;
    margin: 2rem 0 1rem 0;
}

/* Map Modal Styles */
.map-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    padding: 20px;
}

.map-modal-content {
    background: white;
    border-radius: 15px;
    max-width: 800px;
    width: 100%;
    max-height: 90vh;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.map-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
}

.map-modal-title {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
}

.map-modal-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 50%;
    transition: background-color 0.3s ease;
}

.map-modal-close:hover {
    background: rgba(255, 255, 255, 0.2);
}

.map-container {
    height: 400px;
    position: relative;
}

.map-container iframe {
    width: 100%;
    height: 100%;
    border: none;
}

.map-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: var(--text-color);
}

.map-loading i {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
}

.map-fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 2rem;
    color: var(--text-color);
    text-align: center;
}

.map-fallback i {
    font-size: 3rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
}

.map-fallback h3 {
    margin: 0.5rem 0;
    color: var(--text-color);
}

.map-fallback p {
    margin: 1rem 0;
    color: var(--text-light);
}

.fallback-maps-btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1rem;
}

.fallback-maps-btn:hover {
    background: var(--secondary-color);
    color: var(--text-color);
    transform: translateY(-2px);
}

/* Main Destination Map Styles */
.main-destination-map {
    margin-top: 2rem;
    border: 2px solid var(--border-color);
    border-radius: 15px;
    overflow: hidden;
    background: white;
    box-shadow: 0 5px 20px var(--shadow-light);
    transition: all 0.3s ease;
}

.main-destination-map.expanded {
    position: fixed;
    top: 80px;
    left: 20px;
    right: 20px;
    bottom: 20px;
    z-index: 9999;
    margin: 0;
    border-radius: 10px;
}

.map-header {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.map-header h3 {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.map-toggle-btn {
    background: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    padding: 0.5rem;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.map-toggle-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(1.05);
}

.main-map-container {
    height: 300px;
    width: 100%;
    background: #f0f0f0;
}

.main-destination-map.expanded .main-map-container {
    height: calc(100% - 120px);
}

.map-controls {
    padding: 1rem;
    background: var(--light-bg);
    border-top: 1px solid var(--border-color);
    text-align: center;
}

.google-maps-btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 20px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
}

.google-maps-btn:hover {
    background: var(--secondary-color);
    color: var(--text-color);
    transform: translateY(-1px);
}

/* Test Map Styles */
.test-map-container {
    margin-top: 2rem;
    border: 2px solid var(--border-color);
    border-radius: 15px;
    overflow: hidden;
    background: white;
    box-shadow: 0 5px 20px var(--shadow-light);
}

.test-map {
    height: 300px;
    width: 100%;
    background: #f0f0f0;
}

@media (max-width: 768px) {
    .main-destination-map.expanded {
        top: 10px;
        left: 10px;
        right: 10px;
        bottom: 10px;
    }
    
    .main-map-container {
        height: 250px;
    }
    
    .main-destination-map.expanded .main-map-container {
        height: calc(100% - 110px);
    }
    
    .test-map {
        height: 200px;
    }
}

.map-modal-footer {
    padding: 1rem 1.5rem;
    background: var(--light-bg);
    border-top: 1px solid var(--border-color);
    text-align: center;
}

.open-google-maps-btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
}

.open-google-maps-btn:hover {
    background: var(--secondary-color);
    color: var(--text-color);
    transform: translateY(-2px);
}

@media (max-width: 768px) {
    .map-modal {
        padding: 10px;
    }
    
    .map-modal-content {
        width: 100%;
        max-height: 95vh;
    }
    
    .map-container {
        height: 300px;
    }
    
    .activity-item {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .map-btn {
        align-self: flex-end;
        margin-top: 0.5rem;
        margin-left: 0;
    }
}
</style>`;

// Add styles to head
document.head.insertAdjacentHTML("beforeend", itineraryStyles);

// Initialize test map with Google Maps
function initTestMap() {
  setTimeout(() => {
    const mapContainer = document.getElementById("test-leaflet-map");

    // Use Google Maps iframe embed
    mapContainer.innerHTML = `
      <iframe
        width="100%"
        height="100%"
        style="border:0"
        loading="lazy"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615674896!3d48.85837007928757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s">
      </iframe>
    `;
  }, 500);
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  console.log("AI Travel Planning Bot initialized");

  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = "smooth";

  // Initialize test map
  initTestMap();

  // Auto-focus destination input when planner is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.id === "planner") {
        setTimeout(() => {
          destinationInput.focus();
        }, 500);
      }
    });
  });

  const plannerSection = document.getElementById("planner");
  if (plannerSection) {
    observer.observe(plannerSection);
  }
});
