import { FACEBOOK_LINK } from 'constants/index';

// Posts from the firm's own Facebook page and Instagram accounts, shown
// through the platforms' official embeds (no media is copied to the site).
// To show newer posts, put their links at the top of these lists.

const fbPost = (url) =>
  `https://www.facebook.com/plugins/post.php?${new URLSearchParams({
    href: url,
    show_text: 'true',
    width: '380',
  }).toString()}`;

const fbVideo = (url) =>
  `https://www.facebook.com/plugins/video.php?${new URLSearchParams({
    href: url,
    show_text: 'false',
    width: '340',
  }).toString()}`;

const igPost = (path) => `https://www.instagram.com/${path}/embed/`;

export const facebookPosts = [
  {
    id: 'fb-1627117826094482',
    src: fbPost(`${FACEBOOK_LINK}/posts/1627117826094482`),
    width: 380,
    height: 640,
  },
  {
    id: 'fb-reel-1147472127828813',
    src: fbVideo('https://www.facebook.com/reel/1147472127828813'),
    width: 340,
    height: 604,
  },
  {
    id: 'fb-1622516943221237',
    src: fbPost(`${FACEBOOK_LINK}/posts/1622516943221237`),
    width: 380,
    height: 640,
  },
  {
    id: 'fb-1620639973408934',
    src: fbPost(`${FACEBOOK_LINK}/posts/1620639973408934`),
    width: 380,
    height: 640,
  },
  {
    id: 'fb-1619393306866934',
    src: fbPost(`${FACEBOOK_LINK}/posts/1619393306866934`),
    width: 380,
    height: 640,
  },
  {
    id: 'fb-1611432350996363',
    src: fbPost(`${FACEBOOK_LINK}/posts/1611432350996363`),
    width: 380,
    height: 640,
  },
  {
    id: 'fb-1599541248852140',
    src: fbPost(`${FACEBOOK_LINK}/posts/1599541248852140`),
    width: 380,
    height: 640,
  },
];

export const instagramPosts = [
  {
    id: 'ig-DXyXGLUxW37',
    src: igPost('reel/DXyXGLUxW37'),
    width: 340,
    height: 600,
  },
  {
    id: 'ig-DNYGij1M5RN',
    src: igPost('p/DNYGij1M5RN'),
    width: 340,
    height: 600,
  },
  {
    id: 'ig-DM-j8CiIxE8',
    src: igPost('reel/DM-j8CiIxE8'),
    width: 340,
    height: 600,
  },
  {
    id: 'ig-DLzssqaNDV5',
    src: igPost('reel/DLzssqaNDV5'),
    width: 340,
    height: 600,
  },
  {
    id: 'ig-DC2BCD7tLGj',
    src: igPost('p/DC2BCD7tLGj'),
    width: 340,
    height: 600,
  },
  {
    id: 'ig-DCzL2SJNgdX',
    src: igPost('p/DCzL2SJNgdX'),
    width: 340,
    height: 600,
  },
];
