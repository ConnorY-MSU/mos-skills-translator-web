// Every photograph on the site, with the credit DVIDS lists for it. All are
// public domain U.S. Marine Corps images. The credits page is built from this.
export const PHOTOS = {
  hero: { file: 'hero.jpg', id: '9285109', by: 'Cpl. Rodney Frye', alt: 'Marines fire from a line during a squad attack live-fire range' },
  rifle: { file: 'rifle.jpg', id: '9107365', by: 'Pfc. Brianna Davidson', alt: 'A Marine rifleman fires during squad attacks' },
  machinegun: { file: 'machinegun.jpg', id: '9452555', by: 'Sgt. Maurion Moore', alt: 'Marine machine gunners at an M240B live-fire range' },
  mortar: { file: 'mortar.jpg', id: '9452783', by: 'Sgt. Maurion Moore', alt: 'A Marine mortarman gives orders during a live-fire range' },
  recon: { file: 'recon.jpg', id: '9051308', by: 'Cpl. Peter Eilen', alt: 'Reconnaissance Marines tread water during training' },
  raider: { file: 'raider.jpg', id: '8440459', by: 'Sgt. Evan Jones', alt: 'Marine Raiders conduct boarding training' },
  landing: { file: 'landing.jpg', id: '9179874', by: 'Lance Cpl. Alexandria Serrano', alt: 'Marines come ashore from a landing craft' },
};

export const PHOTO_FOR_MOS = { '0311': 'rifle', '0331': 'machinegun', '0341': 'mortar', '0321': 'recon', '0372': 'raider' };

export const srcOf = (key) => `/photos/${PHOTOS[key].file}`;
export const pageOf = (key) => `https://www.dvidshub.net/image/${PHOTOS[key].id}`;
