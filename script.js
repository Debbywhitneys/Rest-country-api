 const countriesGrid = document.getElementById('countriesGrid');
        const searchInput = document.getElementById('searchInput');
        const filterBtn = document.getElementById('filterBtn');
        const filterOptions = document.getElementById('filterOptions');
        const darkModeToggle = document.getElementById('dark-mode-toggle');

        let allCountries = [];
        let currentFilter = 'all';

// feature 1: dark mode toggle
         function loadDarkModePreference() {
            const isDarkMode = localStorage.getItem('darkMode') === 'true';
            
            if (isDarkMode) {
                document.body.classList.add('dark-mode');
            }
        }

       
        darkModeToggle.addEventListener('click', () => {
            
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            
           
            localStorage.setItem('darkMode', isDarkMode);
            console.log('Dark mode:', isDarkMode ? 'ON' : 'OFF');
        });

        loadDarkModePreference();




      
        // step 2: Fetch Countries from API
       
        
        function fetchCountries() {
        
            
            fetch('./data.json')
                .then(response => response.json())
                .then(data => {
                    allCountries = data;
                    displayCountries(allCountries);
                })
                .catch(error => {
                    console.error('Error fetching countries:', error);
                    countriesGrid.innerHTML = '<div class="loading">Failed to load countries</div>';
                });
        }


        // step 3 : Display Countries on Page
        
          function displayCountries(countries) {
          
            countriesGrid.innerHTML = '';

            countries.forEach(country => {
                const countryCard = createCountryCard(country);
                countriesGrid.appendChild(countryCard);
            });
        }

        
        // step 4 :Create a Country Card
        
        
        function createCountryCard(country) {
            const card = document.createElement('div');
            card.className = 'country-card';
            
            // Handle different data formats (name, flags, capital)
            const countryName = country.name.common || country.name || 'Unknown';
            const flagUrl = country.flags?.svg || country.flags?.png || country.flag || '';
            const capital = Array.isArray(country.capital) 
                ? country.capital[0] 
                : country.capital || 'N/A';
            
            card.innerHTML = `
                <div class="flag-container">
                    <img src="${flagUrl}" alt="${countryName} flag">
                </div>
                <div class="country-details">
                    <h2 class="country-name">${countryName}</h2>
                    <div class="country-info">
                        <p><span>Population:</span> ${country.population?.toLocaleString() || 'N/A'}</p>
                        <p><span>Region:</span> ${country.region || 'N/A'}</p>
                        <p><span>Capital:</span> ${capital}</p>
                    </div>
                </div>
            `;
            
            return card;
        }

        


       
        // step 5: Search Functionality
        
      searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    
    console.log('Searching for:', searchTerm);
    
    const filtered = allCountries.filter(country => {
        const countryName = (country.name?.common || country.name || '').toLowerCase();
        
     
        console.log('Checking:', countryName, '- Match:', countryName.includes(searchTerm));
        
        return countryName.includes(searchTerm);
    });
    
    console.log('Found countries:', filtered.length);
    displayCountries(filtered);
});

        // step 6: Filter by Region
        

        // Toggle filter dropdown
        filterBtn.addEventListener('click', () => {
            filterOptions.classList.toggle('active');
        });

        // Handle filter selection
        filterOptions.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-option')) {
                const region = e.target.dataset.region;
                currentFilter = region;
                
                // Update button text
                filterBtn.childNodes[0].textContent = region === 'all' ? 'Filter by Region' : region;
                
                // Filter countries
                let filtered = allCountries;
                if (region !== 'all') {
                    filtered = allCountries.filter(country => country.region === region);
                }
                
                displayCountries(filtered);
                
                // Close dropdown
                filterOptions.classList.remove('active');
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.filter-dropdown')) {
                filterOptions.classList.remove('active');
            }
        });

        // ========================================
        // Initialize App
        // ========================================
        
        fetchCountries();