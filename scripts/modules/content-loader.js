/**
 * RCCG Junior Church - Content Loader Module
 * 
 * ARCHITECTURE: Dynamic content loading from JSON files
 * WHY: Allows non-technical teachers to update content easily
 * LOADING STATES: Skeleton → Content | Error (user feedback on each state)
 * 
 * PROGRESSIVE ENHANCEMENT:
 * - Without JS: Shows skeleton placeholders (acceptable)
 * - With JS: Loads and displays real content from JSON
 */

(function () {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    loadUpcomingEvents();
    updateCurrentYear();
  }

  // ===============================================
  // LOAD UPCOMING EVENTS FROM JSON
  // ===============================================

  async function loadUpcomingEvents() {
    const container = document.getElementById('events-container');
    const errorContainer = document.getElementById('events-error');

    if (!container) {
      console.warn('Events container not found');
      return;
    }

    try {
      // Show loading state (skeletons already in HTML)
      console.log('Loading events from data/events.json...');

      // Fetch events data
      const response = await fetch('data/events.json');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Validate data structure
      if (!data.events || !Array.isArray(data.events)) {
        throw new Error('Invalid events data structure');
      }

      // Get upcoming events (next 3)
      const upcomingEvents = getUpcomingEvents(data.events, 3);

      // Clear skeleton loaders
      container.innerHTML = '';

      // Render events or show empty state
      if (upcomingEvents.length === 0) {
        container.innerHTML = `
          <div class="text-center" style="grid-column: 1 / -1; padding: 3rem;">
            <p class="text-xl text-gray-500">No upcoming events at the moment. Check back soon!</p>
          </div>
        `;
      } else {
        upcomingEvents.forEach(event => {
          const eventCard = createEventCard(event);
          container.appendChild(eventCard);
        });
      }

      console.log(`✅ Loaded ${upcomingEvents.length} upcoming events`);

    } catch (error) {
      // Log error
      window.logError(error, { context: 'loadUpcomingEvents' });

      // Show user-friendly error
      container.innerHTML = '';
      if (errorContainer) {
        errorContainer.classList.remove('hidden');
      } else {
        container.innerHTML = `
          <div class="text-center" style="grid-column: 1 / -1; padding: 3rem;">
            <p class="text-error">Unable to load events. Please refresh the page or try again later.</p>
          </div>
        `;
      }

      // Show toast notification
      window.showErrorToast('Could not load events. Please check your connection.');
    }
  }

  // ===============================================
  // FILTER UPCOMING EVENTS
  // Returns events sorted by date (nearest first)
  // ===============================================

  function getUpcomingEvents(events, limit = 3) {
    const now = new Date();

    return events
      .filter(event => {
        const eventDate = new Date(event.date + 'T' + (event.time || '00:00'));
        return eventDate >= now; // Future events only
      })
      .sort((a, b) => {
        const dateA = new Date(a.date + 'T' + (a.time || '00:00'));
        const dateB = new Date(b.date + 'T' + (b.time || '00:00'));
        return dateA - dateB; // Nearest first
      })
      .slice(0, limit);
  }

  // ===============================================
  // CREATE EVENT CARD ELEMENT
  // Returns a fully formed event card as DOM element
  // ===============================================

  function createEventCard(event) {
    const card = document.createElement('article');
    card.className = 'card card--event';
    card.setAttribute('role', 'listitem');

    // Parse date
    const eventDate = new Date(event.date);
    const dayOfMonth = eventDate.getDate();
    const month = eventDate.toLocaleDateString('en-US', { month: 'short' });

    // Get age group badges
    const ageGroupBadges = event.ageGroups
      ? event.ageGroups.map(ag => getAgeGroupBadge(ag)).join(' ')
      : '';

    // Sanitize content (prevent XSS)
    const title = sanitizeHTML(event.title);
    const description = sanitizeHTML(event.description);
    const location = event.location ? sanitizeHTML(event.location) : 'Junior Church';

    card.innerHTML = `
      <div class="card__image-container">
        ${event.image ? `
          <img 
            src="${sanitizeHTML(event.image)}" 
            alt="${title}"
            class="card__image"
            loading="lazy"
            onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, var(--color-rccg-blue) 0%, var(--color-rccg-blue-light) 100%)';">
        ` : `
          <div class="card__image" style="background: linear-gradient(135deg, var(--color-rccg-blue) 0%, var(--color-rccg-blue-light) 100%);"></div>
        `}
        ${event.badge ? `<span class="card__badge">${sanitizeHTML(event.badge)}</span>` : ''}
      </div>
      <div class="card__body">
        <h3 class="card__title">${title}</h3>
        ${ageGroupBadges ? `<div class="mb-2">${ageGroupBadges}</div>` : ''}
        <p class="card__text">${description}</p>
      </div>
      <div class="card__footer">
        <div class="card__date">
          <div class="card__date-day">${dayOfMonth}</div>
          <div class="card__date-month">${month}</div>
        </div>
        <div style="flex: 1;">
          <div class="card__meta">
            <svg class="card__meta-icon" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
            </svg>
            <span>${event.time || 'TBA'}</span>
          </div>
          <div class="card__meta">
            <svg class="card__meta-icon" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
            </svg>
            <span>${location}</span>
          </div>
        </div>
      </div>
    `;

    return card;
  }

  // ===============================================
  // GET AGE GROUP BADGE
  // Returns styled badge for age group
  // ===============================================

  function getAgeGroupBadge(ageGroup) {
    const badges = {
      'all': '<span class="badge bg-rccg-blue text-white" style="padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; display: inline-block;">All Ages</span>',
      '0-5': '<span class="badge bg-age-nursery" style="padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; display: inline-block;">Nursery</span>',
      '6-8': '<span class="badge bg-age-beginners" style="padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; display: inline-block;">Beginners</span>',
      '9-12': '<span class="badge bg-age-juniors" style="padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; display: inline-block;">Juniors</span>',
      '13-15': '<span class="badge bg-age-intermediates" style="padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; display: inline-block;">Intermediates</span>',
      '16-19': '<span class="badge bg-age-seniors" style="padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; display: inline-block;">Seniors</span>',
    };

    return badges[ageGroup] || '';
  }

  // ===============================================
  // SANITIZE HTML
  // WHY: Prevent XSS attacks from malicious JSON data
  // ===============================================

  function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
  }

  // ===============================================
  // UPDATE CURRENT YEAR IN FOOTER
  // Simple utility to keep copyright year current
  // ===============================================

  function updateCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  // ===============================================
  // EXPOSE FOR OTHER MODULES (if needed)
  // ===============================================

  window.contentLoader = {
    loadUpcomingEvents,
    getUpcomingEvents,
    createEventCard,
  };

  console.log('✅ Content loader module initialized');

})();
