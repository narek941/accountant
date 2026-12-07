// The firm's own photos and videos, served from public/media.
//
// To use them, export the original files from your phone or from
// Facebook / Instagram ("Download" on your own post), put them in
// public/media, and list them here. Anything left empty simply falls back
// to the current design, so the site never shows a broken image.
//
// - heroVideo: a short (10-20 s), muted, landscape or square MP4, about
//   1280 px wide and under 5 MB. It plays on a loop behind the hero logo card.
// - heroPoster: a still JPG from the same video, shown while it loads.
// - heroImage: a photo used behind the hero logo card when there is no video.
// - gallery: photos of the office, classes and team (JPG or WebP, about
//   1200 px on the long side). They scroll in a strip under the hero.

// The current photos come from the firm's Instagram posts and reel covers.
const siteMedia = {
  heroVideo: '',
  heroPoster: '',
  heroImage: '/media/team.jpg',
  gallery: [
    {
      src: '/media/office.jpg',
      alt: 'Team meeting at the ACC Accountant office',
    },
    {
      src: '/media/team-laptop.jpg',
      alt: 'The ACC Accountant team around a laptop',
    },
    { src: '/media/calculator.jpg', alt: 'Working with a calculator' },
    {
      src: '/media/meeting.jpg',
      alt: 'Colleagues working together at the office',
    },
    { src: '/media/team-style.jpg', alt: 'The ACC Accountant team' },
    { src: '/media/coffee.jpg', alt: 'Coffee and an ACC Accountant notebook' },
    { src: '/media/class.jpg', alt: 'The team at work' },
  ],
};

export default siteMedia;
