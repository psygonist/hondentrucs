(() => {
  'use strict';

  const STORAGE_KEY = 'trucschool-local-v1';

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (!Array.isArray(saved.dogs)) return;

    const dogs = saved.dogs.filter((dog) => dog && typeof dog === 'object');
    const activeDog = dogs.find((dog) => dog.id === saved.activeDogId) || dogs[0];
    const name = typeof activeDog?.name === 'string' ? activeDog.name.trim() : '';
    if (!name) return;

    document.querySelectorAll('[data-dog-cta-label]').forEach((label) => {
      label.textContent = `Verder met ${name}`;
    });
  } catch (_error) {
    // Keep the generic invitation if local profile data is unavailable or invalid.
  }
})();