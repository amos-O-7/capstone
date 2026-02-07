/**
 * AutoHub Kenya - Listings Page JavaScript
 * Handles car listings display, search, and filtering functionality
 */

// ============================================
// CAR DATA
// ============================================

const carsData = [
    {
        id: 1,
        make: "Toyota",
        model: "Land Cruiser V8",
        year: 2020,
        price: 8500000,
        mileage: 45000,
        fuelType: "Diesel",
        location: "Nairobi",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        id: 2,
        make: "Honda",
        model: "Fit Hybrid",
        year: 2018,
        price: 1200000,
        mileage: 62000,
        fuelType: "Hybrid",
        location: "Mombasa",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
        id: 3,
        make: "Nissan",
        model: "X-Trail",
        year: 2019,
        price: 2800000,
        mileage: 38000,
        fuelType: "Petrol",
        location: "Kisumu",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
        id: 4,
        make: "Subaru",
        model: "Impreza",
        year: 2017,
        price: 1650000,
        mileage: 55000,
        fuelType: "Petrol",
        location: "Nakuru",
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
        id: 5,
        make: "Mazda",
        model: "Demio",
        year: 2016,
        price: 950000,
        mileage: 70000,
        fuelType: "Petrol",
        location: "Eldoret",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    {
        id: 6,
        make: "Mercedes-Benz",
        model: "C-Class",
        year: 2021,
        price: 6200000,
        mileage: 28000,
        fuelType: "Diesel",
        location: "Nairobi",
        gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
    },
    {
        id: 7,
        make: "Toyota",
        model: "Prado",
        year: 2019,
        price: 5500000,
        mileage: 52000,
        fuelType: "Diesel",
        location: "Nairobi",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
    },
    {
        id: 8,
        make: "Nissan",
        model: "Note",
        year: 2015,
        price: 850000,
        mileage: 85000,
        fuelType: "Petrol",
        location: "Mombasa",
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"
    },
    {
        id: 9,
        make: "Subaru",
        model: "Forester",
        year: 2018,
        price: 2200000,
        mileage: 48000,
        fuelType: "Petrol",
        location: "Nakuru",
        gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
    },
    {
        id: 10,
        make: "Honda",
        model: "Vezel",
        year: 2020,
        price: 2500000,
        mileage: 35000,
        fuelType: "Hybrid",
        location: "Nairobi",
        gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"
    },
    {
        id: 11,
        make: "BMW",
        model: "X5",
        year: 2019,
        price: 7200000,
        mileage: 42000,
        fuelType: "Diesel",
        location: "Nairobi",
        gradient: "linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)"
    },
    {
        id: 12,
        make: "Mazda",
        model: "CX-5",
        year: 2017,
        price: 2100000,
        mileage: 58000,
        fuelType: "Petrol",
        location: "Kisumu",
        gradient: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)"
    },
    {
        id: 13,
        make: "Volkswagen",
        model: "Golf",
        year: 2016,
        price: 1400000,
        mileage: 72000,
        fuelType: "Petrol",
        location: "Eldoret",
        gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)"
    },
    {
        id: 14,
        make: "Toyota",
        model: "Vitz",
        year: 2014,
        price: 750000,
        mileage: 95000,
        fuelType: "Petrol",
        location: "Thika",
        gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
    },
    {
        id: 15,
        make: "Nissan",
        model: "Serena",
        year: 2013,
        price: 1100000,
        mileage: 105000,
        fuelType: "Petrol",
        location: "Mombasa",
        gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
    }
];

// ============================================
// GLOBAL STATE
// ============================================

let filteredCars = [...carsData];
let currentSort = 'newest';

// ============================================
// RENDERING FUNCTIONS
// ============================================

/**
 * Create HTML for a single car card
 * @param {object} car - Car data object
 * @returns {string} HTML string
 */
function createCarCard(car) {
    return `
        <div class="car-card" data-car-id="${car.id}">
            <div class="car-image-placeholder" style="background: ${car.gradient};">
                <span class="placeholder-text">${car.make} ${car.model}</span>
            </div>
            <div class="car-details">
                <h3>${car.make} ${car.model}</h3>
                <p class="car-meta">${car.year} • ${car.mileage.toLocaleString()} km • ${car.fuelType}</p>
                <p class="car-price">${formatKES(car.price)}</p>
                <p class="car-location">📍 ${car.location}</p>
                <button onclick="viewCarDetails(${car.id})" class="btn btn-secondary btn-block">View Details</button>
            </div>
        </div>
    `;
}

/**
 * Render all cars to the listings grid
 */
function renderCars() {
    const listingsContainer = document.getElementById('carListings');
    const noResults = document.getElementById('noResults');
    const resultCount = document.getElementById('resultCount');

    if (!listingsContainer) return;

    if (filteredCars.length === 0) {
        listingsContainer.innerHTML = '';
        if (noResults) noResults.classList.remove('hidden');
        if (resultCount) resultCount.textContent = '0';
    } else {
        const carsHTML = filteredCars.map(car => createCarCard(car)).join('');
        listingsContainer.innerHTML = carsHTML;
        if (noResults) noResults.classList.add('hidden');
        if (resultCount) resultCount.textContent = filteredCars.length;
    }

    // Track filter action
    trackInteraction('cars_filtered', {
        count: filteredCars.length,
        totalCars: carsData.length
    });
}

// ============================================
// FILTERING FUNCTIONS
// ============================================

/**
 * Filter cars by search query
 * @param {string} query - Search query
 * @returns {array} Filtered cars
 */
function filterBySearch(cars, query) {
    if (!query) return cars;

    const lowerQuery = query.toLowerCase();
    return cars.filter(car => {
        const makeModel = `${car.make} ${car.model}`.toLowerCase();
        return makeModel.includes(lowerQuery);
    });
}

/**
 * Filter cars by make
 * @param {array} cars - Array of cars
 * @param {string} make - Car make
 * @returns {array} Filtered cars
 */
function filterByMake(cars, make) {
    if (!make) return cars;
    return cars.filter(car => car.make === make);
}

/**
 * Filter cars by price range
 * @param {array} cars - Array of cars
 * @param {string} priceRange - Price range string (e.g., "0-500000")
 * @returns {array} Filtered cars
 */
function filterByPrice(cars, priceRange) {
    if (!priceRange) return cars;

    if (priceRange.endsWith('+')) {
        const minPrice = parseInt(priceRange.replace('+', ''));
        return cars.filter(car => car.price >= minPrice);
    }

    const [min, max] = priceRange.split('-').map(Number);
    return cars.filter(car => car.price >= min && car.price <= max);
}

/**
 * Filter cars by year range
 * @param {array} cars - Array of cars
 * @param {string} yearRange - Year range string (e.g., "2020-2022")
 * @returns {array} Filtered cars
 */
function filterByYear(cars, yearRange) {
    if (!yearRange) return cars;

    const [minYear, maxYear] = yearRange.split('-').map(Number);
    return cars.filter(car => car.year >= minYear && car.year <= maxYear);
}

/**
 * Apply all filters
 */
function applyFilters() {
    const searchQuery = document.getElementById('searchInput')?.value || '';
    const makeFilter = document.getElementById('makeFilter')?.value || '';
    const priceFilter = document.getElementById('priceFilter')?.value || '';
    const yearFilter = document.getElementById('yearFilter')?.value || '';

    // Start with all cars
    let result = [...carsData];

    // Apply each filter
    result = filterBySearch(result, searchQuery);
    result = filterByMake(result, makeFilter);
    result = filterByPrice(result, priceFilter);
    result = filterByYear(result, yearFilter);

    // Update filtered cars
    filteredCars = result;

    // Apply sorting
    applySorting();

    // Render results
    renderCars();
}

// ============================================
// SORTING FUNCTIONS
// ============================================

/**
 * Sort cars based on current sort option
 */
function applySorting() {
    switch (currentSort) {
        case 'newest':
            filteredCars.sort((a, b) => b.id - a.id);
            break;
        case 'price-low':
            filteredCars.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredCars.sort((a, b) => b.price - a.price);
            break;
        case 'year-new':
            filteredCars.sort((a, b) => b.year - a.year);
            break;
        case 'year-old':
            filteredCars.sort((a, b) => a.year - b.year);
            break;
        default:
            break;
    }
}

/**
 * Handle sort change
 * @param {string} sortValue - Sort option value
 */
function handleSortChange(sortValue) {
    currentSort = sortValue;
    applySorting();
    renderCars();

    // Track sort action
    trackInteraction('cars_sorted', { sortBy: sortValue });
}

// ============================================
// RESET FILTERS
// ============================================

/**
 * Reset all filters to default
 */
function resetFilters() {
    // Reset form inputs
    const searchInput = document.getElementById('searchInput');
    const makeFilter = document.getElementById('makeFilter');
    const priceFilter = document.getElementById('priceFilter');
    const yearFilter = document.getElementById('yearFilter');
    const sortFilter = document.getElementById('sortFilter');

    if (searchInput) searchInput.value = '';
    if (makeFilter) makeFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (yearFilter) yearFilter.value = '';
    if (sortFilter) {
        sortFilter.value = 'newest';
        currentSort = 'newest';
    }

    // Reset filtered cars
    filteredCars = [...carsData];
    applySorting();
    renderCars();

    // Show notification
    showNotification('Filters reset successfully', 'info');

    // Track reset action
    trackInteraction('filters_reset');
}

// ============================================
// CAR DETAILS
// ============================================

/**
 * View car details (placeholder function)
 * @param {number} carId - Car ID
 */
function viewCarDetails(carId) {
    const car = carsData.find(c => c.id === carId);

    if (car) {
        // Track view details action
        trackInteraction('car_viewed', {
            carId: carId,
            make: car.make,
            model: car.model
        });

        // Show notification with car details
        showNotification(`Viewing ${car.make} ${car.model} details`, 'info');

        // In a real application, this would navigate to a details page
        console.log('Car Details:', car);

        // Example: Navigate to details page
        // window.location.href = `car-details.html?id=${carId}`;
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Setup event listeners for filters and search
 */
function setupEventListeners() {
    // Search input with debounce
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                applyFilters();
                trackInteraction('search_performed', { query: this.value });
            }, 300);
        });
    }

    // Filter dropdowns
    const makeFilter = document.getElementById('makeFilter');
    const priceFilter = document.getElementById('priceFilter');
    const yearFilter = document.getElementById('yearFilter');

    if (makeFilter) {
        makeFilter.addEventListener('change', applyFilters);
    }

    if (priceFilter) {
        priceFilter.addEventListener('change', applyFilters);
    }

    if (yearFilter) {
        yearFilter.addEventListener('change', applyFilters);
    }

    // Sort filter
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
        sortFilter.addEventListener('change', function() {
            handleSortChange(this.value);
        });
    }

    // Reset button
    const resetButton = document.getElementById('resetFilters');
    if (resetButton) {
        resetButton.addEventListener('click', resetFilters);
    }
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize listings page
 */
function initializeListings() {
    console.log('Listings page initialized');
    console.log('Total cars:', carsData.length);

    // Initial render
    renderCars();

    // Setup event listeners
    setupEventListeners();

    // Track page load
    trackInteraction('listings_page_loaded', {
        totalCars: carsData.length
    });
}

// ============================================
// EXPOSE FUNCTIONS TO GLOBAL SCOPE
// ============================================
window.viewCarDetails = viewCarDetails;
window.resetFilters = resetFilters;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeListings);
} else {
    initializeListings();
}
