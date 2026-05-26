document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('categorySearch');
    let allTalks = [];

    const START_TIME = 10 * 60; // 10:00 AM in minutes
    const TALK_DURATION = 60; // 60 minutes
    const TRANSITION_TIME = 10; // 10 minutes
    const LUNCH_DURATION = 60; // 60 minutes
    const LUNCH_AFTER_TALK = 3;

    async function fetchTalks() {
        try {
            const response = await fetch('/api/talks');
            allTalks = await response.json();
            renderSchedule(allTalks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<div class="error">Failed to load schedule. Please try again later.</div>';
        }
    }

    function formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours > 12 ? hours - 12 : hours;
        return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
    }

    function renderSchedule(talks) {
        scheduleContainer.innerHTML = '';
        
        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<div class="no-results">No talks found for this category.</div>';
            return;
        }

        let currentTime = START_TIME;

        talks.forEach((talk, index) => {
            // Add Lunch Break
            if (index === LUNCH_AFTER_TALK) {
                const lunchEnd = currentTime + LUNCH_DURATION;
                const lunchCard = document.createElement('div');
                lunchCard.className = 'break-card';
                lunchCard.innerHTML = `
                    <div class="time-slot">${formatTime(currentTime)} - ${formatTime(lunchEnd)}</div>
                    <div class="content">Lunch Break</div>
                `;
                scheduleContainer.appendChild(lunchCard);
                currentTime = lunchEnd;
            }

            const startTime = currentTime;
            const endTime = startTime + TALK_DURATION;

            const talkCard = document.createElement('div');
            talkCard.className = 'talk-card';
            talkCard.innerHTML = `
                <div class="time-slot">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                <div class="content">
                    <h2>${talk.title}</h2>
                    <p class="speakers">
                        ${talk.speakers.map(s => `<span class="speaker-link">${s}</span>`).join(', ')}
                    </p>
                    <p class="description">${talk.description}</p>
                    <div class="categories">
                        ${talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                    </div>
                </div>
            `;
            scheduleContainer.appendChild(talkCard);

            // Update time for next talk
            currentTime = endTime + TRANSITION_TIME;
        });

        // Add event listeners to category tags
        document.querySelectorAll('.category-tag').forEach(tag => {
            tag.addEventListener('click', () => {
                searchInput.value = tag.textContent;
                filterTalks();
            });
        });

        // Add event listeners to speaker links
        document.querySelectorAll('.speaker-link').forEach(link => {
            link.addEventListener('click', () => {
                searchInput.value = link.textContent;
                filterTalks();
            });
        });
    }

    function filterTalks() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = allTalks.filter(talk => 
            talk.categories.some(cat => cat.toLowerCase().includes(searchTerm)) ||
            talk.speakers.some(speaker => speaker.toLowerCase().includes(searchTerm))
        );
        renderSchedule(filtered);
    }

    searchInput.addEventListener('input', filterTalks);

    // Back to Top functionality
    const backToTopButton = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'flex';
            backToTopButton.style.alignItems = 'center';
            backToTopButton.style.justifyContent = 'center';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    fetchTalks();
});
