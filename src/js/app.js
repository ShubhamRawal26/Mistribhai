// Mock data store for artisans
const ARTISANS_DATA = {
  rajesh: {
    id: 'rajesh',
    name: 'Rajesh Sharma',
    trade: 'Master Electrician',
    subtrade: 'High-Voltage & Inverter Systems',
    experience: '12 Yrs',
    rate: '₹350/hr',
    numericRate: 350,
    rating: '4.98',
    jobs: '840+ Completed',
    phone: '+91 98450 11223',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdwDnJYNDnDz15-Bx08tBpyD2skJPC6bM3K4IIN7oJIf43mOsiAq6J3dxSxRVfPHI84R6ckcXAsTByocALPQ2x3dPDfVgU_4gEcp1WsWfPXDkNvfxQGd6SOXJ3WX9SEI7P1hPhjL1CFHjjn1bR4d4rM7l_srzM__Q_v0HMUoKgtYphNB7tKu0XgBQiwOub1FFd97lN2EgJuYVlMZWxAWYMdPY-7yeYOIWfv3srbzg',
    description: 'Bengaluru Guild Master Electrician. Expert in power trip diagnostics, 3-phase wiring, inverter setups, and electrical home safety audits.'
  },
  sunita: {
    id: 'sunita',
    name: 'Sunita Devi',
    trade: 'Deep Sanitization & House Help',
    subtrade: 'Kitchen, Bathroom & Floor Care',
    experience: '8 Yrs',
    rate: '₹250/hr',
    numericRate: 250,
    rating: '4.95',
    jobs: '1,210+ Completed',
    phone: '+91 97412 88390',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCen0Lb3GVsiRlCTR2gNHEmYRnQUAwjs313Ipony4-PRzPvk1_v60DcRkFfDODeq7nRS1ZpMeQv0J6fQHD9TGGYegoWHnSjnvGJKcgiszQjZBWHRf_ywGtVb--KI6HGcYqSn8I9J_2mHOHpVjLnfQZKiCMpJCt2wO__PpXZHIAgxkUzuxtJlkDLZLEyC6eOfclFfzc53TybyoEQ1pIsNErylexcP8JKsmFFXMQzuaw',
    description: 'Certified domestic sanitization specialist. Uses hospital-grade eco disinfectants, deep oven/chimney grease degreasers, and automated scrubbing tools.'
  },
  vikram: {
    id: 'vikram',
    name: 'Vikram Singh',
    trade: 'Master Carpenter',
    subtrade: 'Bespoke Carpentry & Furniture Repair',
    experience: '15 Yrs',
    rate: '₹450/hr',
    numericRate: 450,
    rating: '5.00',
    jobs: '124+ Completed',
    phone: '+91 99001 44556',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJyl_Op6k5xtD67yUpNn08Oh1ZaRQlJ9neMXI7YZmJFxBr7cgTWaQvPsht2VcxicW27h13Ld6pPcc1jXBIrkmTZD8zsDFH04cuurewRWa8PrNgQaN0nM1rX-74EgAA6FXUM5hgUZx8QenmAKMkWu_TWj9ovMJRNHBtes-qrbuCd4ir0WWiqNQ_YBDKnseKkY76UGY7L8523jekD_BwJ5XAHY47ywA22HGjz0Bpoo0',
    description: 'Expert in antique wooden restoration, modular kitchen drawer channels, hydraulic hinge adjustments, and high-security deadbolt locks.'
  }
};

// Global App State
window.appState = {
  currentArtisan: null,
  selectedDay: 'Tomorrow',
  selectedTime: '09:00 AM - 11:00 AM',
  selectedAddressTag: 'Home',
  notificationsActive: true,
  currentLocation: 'Indiranagar, Bengaluru',
  activeCategoryFilter: null,
  
  showToast: function(message) {
    const toast = document.getElementById('global-toast');
    const msgEl = document.getElementById('global-toast-msg');
    if (toast && msgEl) {
      msgEl.textContent = message;
      toast.classList.remove('opacity-0', '-translate-y-24');
      toast.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(window.__toastTimeout);
      window.__toastTimeout = setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', '-translate-y-24');
      }, 3000);
    }
  },

  handleForgotPassword: function() {
    const email = document.getElementById('emailInput')?.value || 'your registered email';
    this.showToast(`Password reset link dispatched to ${email}`);
  },

  setLocation: function(loc) {
    this.currentLocation = loc;
    document.querySelectorAll('.current-location-text').forEach(el => {
      el.textContent = loc;
    });
    appModals.close('modal-location');
    this.showToast(`Active area set to ${loc}`);
  },

  useCurrentGPS: function() {
    this.showToast('Locating coordinates via GPS...');
    setTimeout(() => {
      this.setLocation('12th Main, Indiranagar (Current Location)');
    }, 800);
  },

  selectBookingDay: function(btn, day) {
    this.selectedDay = day;
    document.querySelectorAll('.booking-day-btn').forEach(b => {
      b.className = 'booking-day-btn p-2 rounded-lg border border-[#3f3f46] bg-[#201f1f] text-white text-xs font-medium text-center hover:border-white transition-all cursor-pointer';
    });
    btn.className = 'booking-day-btn p-2 rounded-lg border border-white bg-white text-black text-xs font-medium text-center transition-all cursor-pointer';
  },

  selectBookingTime: function(btn, time) {
    this.selectedTime = time;
    document.querySelectorAll('.booking-time-btn').forEach(b => {
      b.className = 'booking-time-btn p-2.5 rounded-lg border border-[#3f3f46] bg-[#201f1f] text-white text-xs font-medium text-center hover:border-white transition-all cursor-pointer';
    });
    btn.className = 'booking-time-btn p-2.5 rounded-lg border border-white bg-white text-black text-xs font-medium text-center transition-all cursor-pointer';
  },

  confirmBooking: function() {
    const btn = document.getElementById('confirm-booking-btn');
    if (btn) {
      btn.innerHTML = `<span class="material-symbols-outlined animate-spin text-[18px]">progress_activity</span><span>Securing Slot with ${this.currentArtisan?.name}...</span>`;
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = `<span>Confirm Direct Booking (₹0 Brokerage)</span><span class="material-symbols-outlined text-[18px]">arrow_forward</span>`;
        btn.disabled = false;
        appModals.close('modal-book-service');
        this.showToast(`Booking Confirmed with ${this.currentArtisan?.name} for ${this.selectedDay}!`);
        // Navigate to bookings screen to show active booking
        window.location.hash = '#bookings';
      }, 1000);
    }
  },

  confirmReschedule: function(newSlot) {
    appModals.close('modal-reschedule');
    const slotEl = document.getElementById('details-modal-slot');
    if (slotEl) slotEl.textContent = newSlot;
    this.showToast(`Visit rescheduled to ${newSlot}`);
  },

  confirmCancellation: function() {
    const reason = document.getElementById('cancel-reason-select')?.value;
    appModals.close('modal-cancel-booking');
    const activeGroup = document.getElementById('active-group');
    if (activeGroup) {
      activeGroup.innerHTML = `
        <div class="p-8 text-center bg-[#1c1b1b] rounded-xl border border-neutral-800">
          <span class="material-symbols-outlined text-4xl text-neutral-500 mb-2">event_busy</span>
          <h3 class="text-white font-semibold text-base">Booking Cancelled</h3>
          <p class="text-zinc-400 text-xs mt-1">Reason: ${reason}. Zero cancellation fees applied.</p>
          <button onclick="location.hash='#services'" class="mt-4 px-4 py-2 bg-white text-black rounded-lg text-xs font-semibold">Book Another Service</button>
        </div>
      `;
    }
    this.showToast('Booking cancelled. No penalty fee.');
  },

  downloadInvoice: function(orderId) {
    this.showToast(`Generating GST Invoice PDF for #${orderId}...`);
    setTimeout(() => {
      // Create a virtual download
      const element = document.createElement('a');
      const invoiceContent = `MISTRI BHAI TAX INVOICE\nOrder: #${orderId}\nPlatform Commission: INR 0.00\nDirect Settlement to Verified Craftsperson\nStatus: PAID / UPI VERIFIED`;
      const file = new Blob([invoiceContent], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `MistriBhai_Invoice_${orderId}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      this.showToast(`Invoice #${orderId} downloaded!`);
    }, 1000);
  },

  setAddressTag: function(btn, tag) {
    this.selectedAddressTag = tag;
    document.querySelectorAll('.address-tag-btn').forEach(b => {
      b.className = 'address-tag-btn flex-1 py-1.5 rounded-lg border border-[#3f3f46] bg-[#201f1f] text-white text-xs font-medium cursor-pointer';
    });
    btn.className = 'address-tag-btn flex-1 py-1.5 rounded-lg border border-white bg-white text-black text-xs font-semibold cursor-pointer';
  },

  saveNewAddress: function() {
    const line1 = document.getElementById('new-addr-line1')?.value || 'New Apartment';
    const line2 = document.getElementById('new-addr-line2')?.value || 'Indiranagar';
    const city = document.getElementById('new-addr-city')?.value || 'Bengaluru';
    const pincode = document.getElementById('new-addr-pincode')?.value || '560038';
    
    appModals.close('modal-add-address');
    this.showToast(`Saved ${this.selectedAddressTag} Address: ${line1}, ${city}`);
  },

  saveProfile: function() {
    const name = document.getElementById('edit-profile-name')?.value || 'Arjun Sharma';
    const phone = document.getElementById('edit-profile-phone')?.value || '+91 98765 43210';
    const email = document.getElementById('edit-profile-email')?.value || 'arjun.sharma@example.com';
    
    appModals.close('modal-edit-profile');
    this.showToast(`Profile updated: ${name}`);
  },

  toggleNotifications: function() {
    this.notificationsActive = !this.notificationsActive;
    this.showToast(`Job alerts & WhatsApp tracking: ${this.notificationsActive ? 'ENABLED' : 'PAUSED'}`);
  },

  setLanguage: function(langDisplay, langCode) {
    appModals.close('modal-language');
    this.showToast(`Language preference set to: ${langDisplay}`);
  },

  handleRealFileUpload: function(input) {
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const dropzone = document.getElementById('insurance-upload-dropzone');
      if (dropzone) {
        dropzone.innerHTML = `
          <div class="flex items-center gap-3 w-full">
            <div class="w-10 h-10 rounded-md bg-white text-black flex items-center justify-center flex-shrink-0">
              <span class="material-symbols-outlined text-[20px]">check_circle</span>
            </div>
            <div class="flex flex-col text-left min-w-0">
              <span class="font-mono-metric text-body-sm text-white truncate font-bold">${file.name}</span>
              <span class="text-xs text-emerald-400">Upload Ready • ${(file.size / (1024*1024)).toFixed(2)} MB</span>
            </div>
          </div>
        `;
        dropzone.classList.add('border-emerald-500');
      }
      this.showToast(`Selected document: ${file.name}`);
    }
  },

  filterByCategory: function(category) {
    const btns = document.querySelectorAll('.category-filter-btn');
    const cards = document.querySelectorAll('.specialist-card');
    
    if (this.activeCategoryFilter === category) {
      // toggle off
      this.activeCategoryFilter = null;
      cards.forEach(c => c.style.display = 'flex');
      btns.forEach(b => {
        b.querySelector('div').classList.remove('bg-white', 'text-black');
        b.querySelector('div').classList.add('bg-[#1c1b1b]', 'text-[#e5e2e1]');
      });
      this.showToast('Showing all categories');
    } else {
      this.activeCategoryFilter = category;
      btns.forEach(b => {
        const cat = b.getAttribute('data-category');
        const iconDiv = b.querySelector('div');
        if (cat === category) {
          iconDiv.classList.add('bg-white', 'text-black');
          iconDiv.classList.remove('bg-[#1c1b1b]', 'text-[#e5e2e1]');
        } else {
          iconDiv.classList.remove('bg-white', 'text-black');
          iconDiv.classList.add('bg-[#1c1b1b]', 'text-[#e5e2e1]');
        }
      });
      
      let matchedCount = 0;
      cards.forEach(c => {
        const cCat = c.getAttribute('data-category');
        if (cCat === category) {
          c.style.display = 'flex';
          matchedCount++;
        } else {
          c.style.display = 'none';
        }
      });
      this.showToast(`Filtered by ${category} (${matchedCount} nearby specialist${matchedCount === 1 ? '' : 's'})`);
    }
  },

  handleServiceSearch: function(query) {
    const q = query.toLowerCase().trim();
    const cards = document.querySelectorAll('.specialist-card');
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (!q || text.includes(q)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }
};

// Global Modals Controller
window.appModals = {
  open: function(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('hidden');
      el.classList.add('flex');
    }
  },
  
  close: function(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('hidden');
      el.classList.remove('flex');
    }
  },

  openLocationModal: function() {
    this.open('modal-location');
  },

  openBookService: function(artisanId) {
    const data = ARTISANS_DATA[artisanId] || ARTISANS_DATA.rajesh;
    appState.currentArtisan = data;
    
    document.getElementById('book-modal-title').textContent = `Book ${data.name}`;
    document.getElementById('book-modal-name').textContent = data.name;
    document.getElementById('book-modal-trade').textContent = data.trade;
    document.getElementById('book-modal-rate').textContent = data.rate;
    document.getElementById('book-modal-avatar').src = data.avatar;
    
    this.open('modal-book-service');
  },

  openArtisanProfile: function(artisanId) {
    const data = ARTISANS_DATA[artisanId] || ARTISANS_DATA.rajesh;
    appState.currentArtisan = data;

    document.getElementById('artisan-view-name').textContent = data.name;
    document.getElementById('artisan-view-trade').textContent = data.trade;
    document.getElementById('artisan-view-rating').textContent = data.rating;
    document.getElementById('artisan-view-jobs').textContent = data.jobs;
    document.getElementById('artisan-view-exp').textContent = data.experience;
    document.getElementById('artisan-view-rate').textContent = data.rate;
    document.getElementById('artisan-view-desc').textContent = data.description;
    document.getElementById('artisan-view-avatar').src = data.avatar;
    
    const bookBtn = document.getElementById('artisan-view-book-btn');
    if (bookBtn) {
      bookBtn.setAttribute('onclick', `appModals.close('modal-artisan-profile'); appModals.openBookService('${artisanId}');`);
    }

    this.open('modal-artisan-profile');
  },

  callCurrentArtisan: function() {
    const phone = appState.currentArtisan?.phone || '+91 98765 43210';
    appState.showToast(`Dialing verified direct line: ${phone}`);
    window.location.href = `tel:${phone.replace(/\s+/g, '')}`;
  },

  openRescheduleModal: function(bookingId) {
    document.getElementById('reschedule-booking-id').textContent = `#${bookingId}`;
    this.open('modal-reschedule');
  },

  openBookingDetails: function(bookingId) {
    this.open('modal-booking-details');
  },

  openCancelModal: function(bookingId) {
    document.getElementById('cancel-booking-id').textContent = `#${bookingId}`;
    this.open('modal-cancel-booking');
  },

  openEditProfileModal: function() {
    this.open('modal-edit-profile');
  },

  openAddAddressModal: function() {
    this.open('modal-add-address');
  },

  openAddressOptions: function() {
    appState.showToast('Address is currently Primary Dispatch point.');
  },

  openLanguageModal: function() {
    this.open('modal-language');
  },

  openTermsModal: function() {
    this.open('modal-terms');
  }
};