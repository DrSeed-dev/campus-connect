function getUser()       { try { return JSON.parse(sessionStorage.getItem('cc_user')); } catch { return null; } }
function setUser(user)   { sessionStorage.setItem('cc_user', JSON.stringify(user)); }
function clearUser()     { sessionStorage.removeItem('cc_user'); }
function getSaved()      { try { return JSON.parse(sessionStorage.getItem('cc_saved')) || []; } catch { return []; } }
function setSaved(arr)   { sessionStorage.setItem('cc_saved', JSON.stringify(arr)); }
function toggleSaved(id) {
  const saved = getSaved();
  const index = saved.indexOf(id);        // find position of this id (-1 if not there)
  if (index === -1) {
    saved.push(id);                        // not saved yet — add it
  } else {
    saved.splice(index, 1);               // already saved — remove it
  }
  setSaved(saved);
  return saved.includes(id);             // return new state (true = now saved)
}
function isListingSaved(id) { return getSaved().includes(id); }
function getMyListings()       { try { return JSON.parse(sessionStorage.getItem('cc_my_listings')) || []; } catch { return []; } }
function addMyListing(listing) {
  const all = getMyListings();
  all.unshift(listing);                   // unshift adds to the FRONT of the array
  sessionStorage.setItem('cc_my_listings', JSON.stringify(all));
}
function getInitials(name) {
  return (name || 'U')
    .split(' ')
    .map(function(w) { return w[0] || ''; })
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
function whatsappBtnHTML(number, message) {
  const msg = encodeURIComponent(message);
  return `<a href="https://wa.me/${number}?text=${msg}" target="_blank" rel="noopener noreferrer"
    class="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
    <svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.558 4.121 1.532 5.855L.057 23.215a.75.75 0 0 0 .916.913l5.453-1.453A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.734 9.734 0 0 1-4.964-1.358l-.356-.211-3.686.983.994-3.607-.232-.373A9.718 9.718 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
    </svg>
    WhatsApp
  </a>`;
}
function bookmarkBtnHTML(id) {
  const saved   = isListingSaved(id);
  const label   = saved ? 'Remove from saved' : 'Save listing';
  const filled  = saved ? 'fill: #f97316; stroke: #f97316;' : '';
  return `<button
    class="bookmark-btn absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform"
    data-listing-id="${id}"
    aria-label="${label}">
    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" stroke-width="2"
        viewBox="0 0 24 24" style="${filled}">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5 3h14a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
    </svg>
  </button>`;
}
function viewDetailLink(id) {
  return `<a href="listing.html?id=${id}"
    class="text-gray-400 hover:text-brand-500 text-xs font-medium transition-colors">
    View details →
  </a>`;
}
function emptyStateHTML(label) {
  return `<div class="col-span-full text-center py-16">
    <p class="text-4xl mb-3">🔍</p>
    <p class="font-display font-bold text-gray-400 text-lg">No ${label} found</p>
    <p class="text-sm text-gray-400 mt-1">Try a different search or filter</p>
  </div>`;
}
function renderFoodCards(spots) {
  const grid = document.getElementById('food-grid');
  if (!grid) return;
  if (spots.length === 0) { grid.innerHTML = emptyStateHTML('food spots'); return; }
  grid.innerHTML = spots.map(function(spot) {
    return `
      <div class="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
        <div class="relative">
          <div class="aspect-video bg-gradient-to-br ${spot.gradient} flex items-center justify-center text-6xl">${spot.emoji}</div>
          ${bookmarkBtnHTML(spot.id)}
        </div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-display font-bold text-base text-gray-900">${spot.name}</h3>
            <span class="text-xs ${spot.statusColor} font-semibold px-2 py-0.5 rounded-full">${spot.status}</span>
          </div>
          <p class="text-xs text-gray-400 mb-2">📍 ${spot.location}</p>
          <p class="text-sm text-gray-500 mb-4">${spot.description}</p>
          <div class="flex items-center justify-between">
            <span class="text-brand-500 font-bold text-sm">${spot.priceLabel}</span>
            <div class="flex items-center gap-2">
              ${viewDetailLink(spot.id)}
              ${whatsappBtnHTML(spot.whatsapp, 'Hi, I found ' + spot.name + ' on Campus Connect!')}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}
function renderHostelCards(hostelsArr) {
  const grid = document.getElementById('hostel-grid');
  if (!grid) return;
  if (hostelsArr.length === 0) { grid.innerHTML = emptyStateHTML('hostels'); return; }
  grid.innerHTML = hostelsArr.map(function(h) {
    const tags = h.amenities.map(function(a) {
      return `<span class="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2 py-0.5 rounded">${a}</span>`;
    }).join('');
    return `
      <div class="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
        <div class="relative">
          <div class="aspect-video bg-gradient-to-br ${h.gradient} flex items-center justify-center text-6xl">${h.emoji}</div>
          ${bookmarkBtnHTML(h.id)}
        </div>
        <div class="p-5">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-xs ${h.availabilityColor} font-semibold px-2 py-0.5 rounded-full">${h.availability}</span>
            <span class="text-xs bg-gray-100 text-gray-600 font-semibold px-2 py-0.5 rounded-full">${h.roomType}</span>
          </div>
          <h3 class="font-display font-bold text-base text-gray-900 mb-1">${h.name}</h3>
          <p class="text-xs text-gray-400 mb-3">📍 ${h.location}</p>
          <div class="flex flex-wrap gap-1.5 mb-4">${tags}</div>
          <div class="flex items-center justify-between">
            <span class="text-brand-500 font-bold text-sm">${h.yearlyPriceLabel}<span class="text-gray-400 font-normal">/year</span></span>
            <div class="flex items-center gap-2">
              ${viewDetailLink(h.id)}
              ${whatsappBtnHTML(h.whatsapp, 'Hi, I saw ' + h.name + ' on Campus Connect!')}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}
function renderMarketCards(items) {
  const grid = document.getElementById('market-grid');
  if (!grid) return;
  if (items.length === 0) { grid.innerHTML = emptyStateHTML('marketplace items'); return; }
  grid.innerHTML = items.map(function(item) {
    return `
      <div class="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
        <div class="relative">
          <div class="aspect-video bg-gradient-to-br ${item.gradient} flex items-center justify-center text-6xl">${item.emoji}</div>
          <span class="absolute top-3 left-3 text-xs ${item.conditionColor} text-white font-semibold px-2 py-0.5 rounded-full">${item.conditionLabel}</span>
          ${bookmarkBtnHTML(item.id)}
        </div>
        <div class="p-5">
          <span class="text-xs ${item.categoryColor} font-semibold px-2 py-0.5 rounded-full mb-2 inline-block">${item.category}</span>
          <h3 class="font-display font-bold text-base text-gray-900 mb-1">${item.name}</h3>
          <p class="text-sm text-gray-500 mb-4">${item.description}</p>
          <div class="flex items-center justify-between">
            <span class="text-brand-500 font-bold text-sm">${item.priceLabel}</span>
            <div class="flex items-center gap-2">
              ${viewDetailLink(item.id)}
              ${whatsappBtnHTML(item.whatsapp, 'Hi, I want to buy ' + item.name + ' on Campus Connect!')}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}
if (document.getElementById('food-grid')) {
  renderFoodCards(foodSpots);
  renderHostelCards(hostels);
  renderMarketCards(marketplace);
}
document.body.addEventListener('click', function(event) {
  const btn = event.target.closest('.bookmark-btn');
  if (!btn) return; // click was not on a bookmark button — ignore
  const id     = btn.getAttribute('data-listing-id');
  const nowSaved = toggleSaved(id);        // toggle in sessionStorage
  const svg = btn.querySelector('svg');
  if (svg) {
    svg.style.fill   = nowSaved ? '#f97316' : 'none';
    svg.style.stroke = nowSaved ? '#f97316' : 'currentColor';
  }
  btn.setAttribute('aria-label', nowSaved ? 'Remove from saved' : 'Save listing');
});
const activeFilters = {
  'food-price':   'all',
  'food-loc':     'all',
  'hostel-price': 'all',
  'hostel-type':  'all',
  'market-cat':   'all',
};
function applySearchAndFilters() {
  const searchEl = document.getElementById('main-search');
  if (!searchEl) return;
  if (typeof foodSpots === 'undefined' ||
      typeof hostels   === 'undefined' ||
      typeof marketplace === 'undefined') {
    console.warn('Campus Connect: listings-data.js has not loaded yet.');
    return;
  }
  const q = searchEl.value.trim().toLowerCase();
  const filteredFood = foodSpots.filter(function(s) {
    const matchSearch  = s.name.toLowerCase().includes(q) || s.location.toLowerCase().includes(q);
    const pf           = activeFilters['food-price'];
    const matchPrice   = pf === 'all' || (pf === 'under500' && s.priceMin < 500) || (pf === '500to900' && s.priceMin >= 500 && s.priceMax <= 900);
    const lf           = activeFilters['food-loc'];
    const matchLoc     = lf === 'all' || s.filterLocation === lf;
    return matchSearch && matchPrice && matchLoc;
  });
  const filteredHostels = hostels.filter(function(h) {
    const matchSearch  = h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q);
    const pf           = activeFilters['hostel-price'];
    const matchPrice   = pf === 'all' || (pf === 'under150k' && h.yearlyPrice < 150000) || (pf === '150k-250k' && h.yearlyPrice >= 150000 && h.yearlyPrice <= 250000);
    const tf           = activeFilters['hostel-type'];
    const matchType    = tf === 'all' || h.filterType === tf;
    return matchSearch && matchPrice && matchType;
  });
  const filteredMarket = marketplace.filter(function(item) {
    const matchSearch = item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    const cf          = activeFilters['market-cat'];
    const matchCat    = cf === 'all' || item.filterCategory === cf;
    return matchSearch && matchCat;
  });
  renderFoodCards(filteredFood);
  renderHostelCards(filteredHostels);
  renderMarketCards(filteredMarket);
}
const mainSearch = document.getElementById('main-search');
if (mainSearch) {
  mainSearch.addEventListener('input', applySearchAndFilters);
}
const searchClearBtn = document.getElementById('search-clear-btn');
if (searchClearBtn) {
  searchClearBtn.addEventListener('click', function() {
    if (mainSearch) { mainSearch.value = ''; mainSearch.focus(); }
    applySearchAndFilters();
  });
}
document.querySelectorAll('.filter-pill').forEach(function(pill) {
  pill.addEventListener('click', function() {
    const group  = pill.getAttribute('data-group');
    const filter = pill.getAttribute('data-filter');
    activeFilters[group] = filter; // update memory
    document.querySelectorAll('[data-group="' + group + '"]').forEach(function(p) {
      p.classList.remove('active-pill', 'border-brand-500', 'bg-brand-50', 'text-brand-600');
      p.classList.add('border-gray-200', 'text-gray-500');
    });
    pill.classList.add('active-pill', 'border-brand-500', 'bg-brand-50', 'text-brand-600');
    pill.classList.remove('border-gray-200', 'text-gray-500');
    applySearchAndFilters();
  });
});
function updateNavAuth() {
  const user = getUser();
  const guestButtons = document.getElementById('guest-buttons');
  const authButtons  = document.getElementById('auth-buttons');
  const mobileGuest  = document.getElementById('mobile-guest');
  const mobileAuth   = document.getElementById('mobile-auth');
  if (user) {
    if (guestButtons) guestButtons.classList.add('hidden');
    if (authButtons)  { authButtons.classList.remove('hidden'); authButtons.classList.add('flex'); }
    if (mobileGuest)  mobileGuest.classList.add('hidden');
    if (mobileAuth)   { mobileAuth.classList.remove('hidden'); mobileAuth.classList.add('flex'); }
    const initials = getInitials(user.name);
    ['avatar-initials', 'mobile-avatar-initials'].forEach(function(id) {
      const el = document.getElementById(id);
      if (el) el.textContent = initials;
    });
    const dn = document.getElementById('dropdown-name');
    const de = document.getElementById('dropdown-email');
    const mn = document.getElementById('mobile-user-name');
    if (dn) dn.textContent = user.name;
    if (de) de.textContent = user.email;
    if (mn) mn.textContent = user.name;
  } else {
    if (guestButtons) guestButtons.classList.remove('hidden');
    if (authButtons)  { authButtons.classList.add('hidden'); authButtons.classList.remove('flex'); }
    if (mobileGuest)  mobileGuest.classList.remove('hidden');
    if (mobileAuth)   { mobileAuth.classList.add('hidden'); mobileAuth.classList.remove('flex'); }
  }
}
updateNavAuth();
const menuBtn    = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', function() {
    const opening = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
  });
  mobileMenu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}
const siteHeader = document.getElementById('site-header');
if (siteHeader) {
  window.addEventListener('scroll', function() {
    siteHeader.classList.toggle('shadow-md', window.scrollY > 10);
    siteHeader.classList.toggle('shadow-sm', window.scrollY <= 10);
  });
}
const avatarBtn       = document.getElementById('avatar-btn');
const profileDropdown = document.getElementById('profile-dropdown');
if (avatarBtn && profileDropdown) {
  avatarBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    profileDropdown.classList.toggle('hidden');
  });
  document.addEventListener('click', function(e) {
    if (profileDropdown && !profileDropdown.contains(e.target)) {
      profileDropdown.classList.add('hidden');
    }
  });
}
function handleSignOut() {
  clearUser();
  updateNavAuth();
  if (profileDropdown) profileDropdown.classList.add('hidden');
  if (mobileMenu)      mobileMenu.classList.add('hidden');
  const protectedPages = ['profile.html', 'saved.html', 'my-listings.html', 'post-listing.html'];
  const currentPage    = window.location.pathname.split('/').pop();
  if (protectedPages.includes(currentPage)) window.location.href = 'index.html';
}
const signoutBtn       = document.getElementById('signout-btn');
const mobileSignoutBtn = document.getElementById('mobile-signout-btn');
if (signoutBtn)       signoutBtn.addEventListener('click', handleSignOut);
if (mobileSignoutBtn) mobileSignoutBtn.addEventListener('click', handleSignOut);
function handlePostListing() {
  if (getUser()) { window.location.href = 'post-listing.html'; }
  else           { window.location.href = 'signin.html'; }
}
const postListingBtn = document.getElementById('post-listing-btn');
const mobilePostBtn  = document.getElementById('mobile-post-btn');
const ctaPostBtn     = document.getElementById('cta-post-btn');
if (postListingBtn) postListingBtn.addEventListener('click', handlePostListing);
if (mobilePostBtn)  mobilePostBtn.addEventListener('click', handlePostListing);
if (ctaPostBtn)     ctaPostBtn.addEventListener('click', handlePostListing);
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
  window.addEventListener('scroll', function() {
    backToTopBtn.classList.toggle('hide-btn', window.scrollY <= 300);
  });
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
const signinBtn     = document.getElementById('signin-btn');
const signinError   = document.getElementById('signin-error');
const signinEmail   = document.getElementById('signin-email');
const signinPass    = document.getElementById('signin-password');
const togglePassBtn = document.getElementById('toggle-password');
if (signinBtn) {
  signinBtn.addEventListener('click', function() {
    const email = signinEmail ? signinEmail.value.trim() : '';
    const pass  = signinPass  ? signinPass.value.trim()  : '';
    if (!email || !pass) { if (signinError) signinError.classList.remove('hidden'); return; }
    if (signinError) signinError.classList.add('hidden');
    const displayName = email.split('@')[0]
      .replace(/[._]/g, ' ')
      .replace(/\b\w/g, function(c) { return c.toUpperCase(); });
    setUser({ name: displayName, email: email });
    const returnTo = new URLSearchParams(window.location.search).get('returnTo');
    window.location.href = returnTo || 'index.html';
  });
}
if (togglePassBtn && signinPass) {
  togglePassBtn.addEventListener('click', function() {
    const show = signinPass.type === 'password';
    signinPass.type = show ? 'text' : 'password';
    togglePassBtn.textContent = show ? 'Hide' : 'Show';
  });
}
const signupBtn           = document.getElementById('signup-btn');
const signupError         = document.getElementById('signup-error');
const signupName          = document.getElementById('signup-name');
const signupEmail         = document.getElementById('signup-email');
const signupPass          = document.getElementById('signup-password');
const toggleSignupPassBtn = document.getElementById('toggle-signup-password');
if (signupBtn) {
  signupBtn.addEventListener('click', function() {
    const name  = signupName  ? signupName.value.trim()  : '';
    const email = signupEmail ? signupEmail.value.trim() : '';
    const pass  = signupPass  ? signupPass.value.trim()  : '';
    if (!name || !email || !pass) { if (signupError) signupError.classList.remove('hidden'); return; }
    if (signupError) signupError.classList.add('hidden');
    setUser({ name: name, email: email });
    window.location.href = 'index.html';
  });
}
if (toggleSignupPassBtn && signupPass) {
  toggleSignupPassBtn.addEventListener('click', function() {
    const show = signupPass.type === 'password';
    signupPass.type = show ? 'text' : 'password';
    toggleSignupPassBtn.textContent = show ? 'Hide' : 'Show';
  });
}
const postListingSubmit  = document.getElementById('post-listing-submit');
const postListingFormEl  = document.getElementById('post-listing-form');
const postListingSuccess = document.getElementById('post-listing-success');
if (postListingSubmit) {
  if (!getUser()) { window.location.href = 'signin.html?returnTo=post-listing.html'; }
  postListingSubmit.addEventListener('click', function() {
    const fields = ['listing-title', 'listing-category', 'listing-location',
                    'listing-price', 'listing-phone', 'listing-desc'];
    fields.forEach(function(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove('border-red-400');
    });
    let hasError = false;
    const values = {};
    fields.forEach(function(id) {
      const el  = document.getElementById(id);
      const val = el ? el.value.trim() : '';
      if (!val) { if (el) el.classList.add('border-red-400'); hasError = true; }
      values[id] = val;
    });
    if (hasError) return;
    const user       = getUser();
    const newListing = {
      id:          'user-' + Date.now(),  // unique id using timestamp
      title:       values['listing-title'],
      category:    values['listing-category'],
      location:    values['listing-location'],
      price:       values['listing-price'],
      phone:       values['listing-phone'],
      description: values['listing-desc'],
      postedBy:    user ? user.name : 'Anonymous',
      postedAt:    new Date().toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    addMyListing(newListing);
    if (postListingFormEl)  postListingFormEl.classList.add('hidden');
    if (postListingSuccess) postListingSuccess.classList.remove('hidden');
  });
}
if (document.getElementById('profile-page')) {
  const user = getUser();
  if (!user) { window.location.href = 'signin.html?returnTo=profile.html'; }
  else {
    const fill = function(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    fill('profile-name',     user.name);
    fill('profile-email',    user.email);
    fill('profile-initials', getInitials(user.name));
    fill('profile-saved-count',   getSaved().length);
    fill('profile-listings-count', getMyListings().length);
    const nameInput  = document.getElementById('profile-name-input');
    const emailInput = document.getElementById('profile-email-input');
    if (nameInput)  nameInput.value  = user.name;
    if (emailInput) emailInput.value = user.email;
    const saveBtn = document.getElementById('save-profile-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function() {
        const newName  = nameInput  ? nameInput.value.trim()  : user.name;
        const newEmail = emailInput ? emailInput.value.trim() : user.email;
        if (!newName || !newEmail) return;
        setUser({ name: newName, email: newEmail });
        fill('profile-name',  newName);
        fill('profile-email', newEmail);
        fill('profile-initials', getInitials(newName));
        const msg = document.getElementById('profile-saved-msg');
        if (msg) { msg.classList.remove('hidden'); setTimeout(function() { msg.classList.add('hidden'); }, 2500); }
      });
    }
  }
}
if (document.getElementById('saved-page')) {
  const user = getUser();
  if (!user) { window.location.href = 'signin.html?returnTo=saved.html'; }
  else {
    const savedIds = getSaved();
    const grid     = document.getElementById('saved-grid');
    const emptyMsg = document.getElementById('saved-empty');
    const countEl  = document.getElementById('saved-count');
    if (countEl) countEl.textContent = savedIds.length;
    if (savedIds.length === 0) {
      if (grid)     grid.classList.add('hidden');
      if (emptyMsg) emptyMsg.classList.remove('hidden');
    } else {
      if (emptyMsg) emptyMsg.classList.add('hidden');
      const allListings = [...foodSpots, ...hostels, ...marketplace];
      const savedListings = allListings.filter(function(listing) {
        return savedIds.includes(listing.id);
      });
      if (grid) {
        grid.innerHTML = savedListings.map(function(listing) {
          const isHostel  = listing.id.startsWith('hostel-');
          const isMarket  = listing.id.startsWith('market-');
          const priceText = isHostel ? listing.yearlyPriceLabel + '/year'
                          : isMarket ? listing.priceLabel
                          : listing.priceLabel;
          const categoryText = isHostel ? listing.roomType
                            : isMarket ? listing.category
                            : 'Food Spot';
          return `
            <div class="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div class="relative">
                <div class="aspect-video bg-gradient-to-br ${listing.gradient} flex items-center justify-center text-6xl">${listing.emoji}</div>
                ${bookmarkBtnHTML(listing.id)}
              </div>
              <div class="p-5">
                <span class="text-xs bg-gray-100 text-gray-600 font-semibold px-2 py-0.5 rounded-full mb-2 inline-block">${categoryText}</span>
                <h3 class="font-display font-bold text-base text-gray-900 mb-1">${listing.name}</h3>
                <p class="text-xs text-gray-400 mb-3">📍 ${listing.location}</p>
                <div class="flex items-center justify-between">
                  <span class="text-brand-500 font-bold text-sm">${priceText}</span>
                  ${viewDetailLink(listing.id)}
                </div>
              </div>
            </div>`;
        }).join('');
      }
    }
  }
}
if (document.getElementById('my-listings-page')) {
  const user = getUser();
  if (!user) { window.location.href = 'signin.html?returnTo=my-listings.html'; }
  else {
    const myGrid    = document.getElementById('my-listings-grid');
    const myEmpty   = document.getElementById('my-listings-empty');
    const myCountEl = document.getElementById('my-listings-count');
    function renderMyListings() {
      const myListings = getMyListings();
      if (myCountEl) myCountEl.textContent = myListings.length;
      if (myListings.length === 0) {
        if (myGrid)  myGrid.classList.add('hidden');
        if (myEmpty) myEmpty.classList.remove('hidden');
        return;
      }
      if (myEmpty) myEmpty.classList.add('hidden');
      if (myGrid)  myGrid.classList.remove('hidden');
      const categoryEmoji = {
        hostel: '🏠', food: '🍲', electronics: '💻',
        books: '📚', furniture: '🪑', other: '📦',
      };
      myGrid.innerHTML = myListings.map(function(listing) {
        return `
          <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4 items-start">
            <!-- Icon area -->
            <div class="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center text-2xl shrink-0">
              ${categoryEmoji[listing.category] || '📦'}
            </div>
            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h3 class="font-display font-bold text-base text-gray-900 leading-tight">${listing.title}</h3>
                <!-- Delete button -->
                <button
                  class="delete-listing-btn text-xs text-red-400 hover:text-red-600 shrink-0 font-medium transition-colors"
                  data-listing-id="${listing.id}">
                  Remove
                </button>
              </div>
              <p class="text-xs text-gray-400 mt-0.5">📍 ${listing.location} · Posted ${listing.postedAt}</p>
              <p class="text-sm text-gray-500 mt-1 line-clamp-2">${listing.description}</p>
              <div class="flex items-center gap-3 mt-3">
                <span class="text-brand-500 font-bold text-sm">${listing.price}</span>
                <span class="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full capitalize">${listing.category}</span>
              </div>
            </div>
          </div>`;
      }).join('');
      myGrid.querySelectorAll('.delete-listing-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
          const id      = btn.getAttribute('data-listing-id');
          const current = getMyListings();
          const updated = current.filter(function(l) { return l.id !== id; });
          sessionStorage.setItem('cc_my_listings', JSON.stringify(updated));
          renderMyListings(); // re-render after deletion
        });
      });
    }
    renderMyListings();
    const newListingBtn = document.getElementById('new-listing-btn');
    if (newListingBtn) newListingBtn.addEventListener('click', function() {
      window.location.href = 'post-listing.html';
    });
  }
}
if (document.getElementById('listing-detail-page')) {
  const params    = new URLSearchParams(window.location.search);
  const listingId = params.get('id');
  const allListings = [...foodSpots, ...hostels, ...marketplace];
  const listing     = allListings.find(function(l) { return l.id === listingId; });
  const detailContainer = document.getElementById('listing-detail-container');
  const notFound        = document.getElementById('listing-not-found');
  if (!listing) {
    if (detailContainer) detailContainer.classList.add('hidden');
    if (notFound)        notFound.classList.remove('hidden');
  } else {
    if (notFound) notFound.classList.add('hidden');
    document.title = listing.name + ' — Campus Connect Abeokuta';
    const isHostel = listing.id.startsWith('hostel-');
    const isMarket = listing.id.startsWith('market-');
    const priceText = isHostel ? listing.yearlyPriceLabel + ' / year'
                    : isMarket ? listing.priceLabel
                    : listing.priceLabel;
    const typeTag = isHostel ? listing.roomType
                  : isMarket ? listing.category
                  : 'Food Spot';
    const amenitiesHTML = isHostel && listing.amenities
      ? `<div class="mb-6">
          <h3 class="font-display font-bold text-sm text-gray-700 mb-3 uppercase tracking-wide">Amenities</h3>
          <div class="flex flex-wrap gap-2">
            ${listing.amenities.map(function(a) {
            return `<span class="text-sm bg-gray-50 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg">${a}</span>`;
            }).join('')}
          </div>
        </div>`
      : '';
    const availBadge = isHostel
      ? `<span class="text-xs ${listing.availabilityColor} font-semibold px-2 py-0.5 rounded-full">${listing.availability}</span>`
      : '';
    const conditionBadge = isMarket
      ? `<span class="text-xs ${listing.conditionColor} text-white font-semibold px-2 py-0.5 rounded-full">${listing.conditionLabel}</span>`
      : '';
    if (detailContainer) {
      detailContainer.innerHTML = `
        <!-- Image area -->
        <div class="bg-gradient-to-br ${listing.gradient} rounded-2xl flex items-center justify-center mb-6" style="height: 240px;">
          <span style="font-size: 5rem;">${listing.emoji}</span>
        </div>
        <!-- Badges row -->
        <div class="flex flex-wrap items-center gap-2 mb-4">
          <span class="text-xs bg-gray-100 text-gray-600 font-semibold px-3 py-1 rounded-full">${typeTag}</span>
          ${availBadge}
          ${conditionBadge}
          ${listing.status ? `<span class="text-xs ${listing.statusColor} font-semibold px-2 py-0.5 rounded-full">${listing.status}</span>` : ''}
        </div>
        <!-- Name + price -->
        <div class="flex items-start justify-between gap-4 mb-3">
          <h1 class="font-display font-bold text-2xl text-gray-900 leading-tight">${listing.name}</h1>
          <span class="text-brand-500 font-bold text-xl shrink-0">${priceText}</span>
        </div>
        <!-- Location -->
        <p class="text-sm text-gray-400 mb-5">📍 ${listing.location}</p>
        <!-- Description -->
        <div class="mb-6">
          <h3 class="font-display font-bold text-sm text-gray-700 mb-2 uppercase tracking-wide">About this listing</h3>
          <p class="text-gray-600 leading-relaxed">${listing.description}</p>
        </div>
        <!-- Amenities (hostel only) -->
        ${amenitiesHTML}
        <!-- Action buttons -->
        <div class="flex flex-col sm:flex-row gap-3">
          ${whatsappBtnHTML(listing.whatsapp, 'Hi, I found ' + listing.name + ' on Campus Connect. Is it still available?')}
          <button
            class="bookmark-btn flex-1 flex items-center justify-center gap-2 border border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white font-semibold py-3 rounded-xl text-sm transition-colors"
            data-listing-id="${listing.id}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
                style="${isListingSaved(listing.id) ? 'fill:#f97316;stroke:#f97316' : ''}">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 3h14a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
            </svg>
            ${isListingSaved(listing.id) ? 'Saved ✓' : 'Save Listing'}
          </button>
        </div>`;
    }
  }
}
