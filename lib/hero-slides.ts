import { optimizeCloudinaryUrl } from '@/lib/cloudinary-utils';

export type HeroSlide = {
  id: string;
  url: string;
  alt?: string;
  title?: string;
  order: number;
  publicId?: string;
  createdAt: string;
};

export const defaultHeroSlides: HeroSlide[] = [
  {
    id: '8424644c-60e6-4020-b137-943efcfc74ee',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794719738/zunoon/hero/1243521a-5951-42f4-b3b6-f72eebde7835.png'),
    alt: 'Zunoon Bhajan Sandhya Celebration',
    title: 'Zunoon Bhajan Sandhya Celebration',
    order: 2,
    publicId: 'zunoon/hero/1243521a-5951-42f4-b3b6-f72eebde7835',
    createdAt: '2026-11-15T05:15:39.480Z'
  },
  {
    id: '3c3846a5-7481-45b5-825d-4e1cb0ab3fb3',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794719789/zunoon/hero/c6cde022-f7a7-47fd-8ef4-58d86f9b2025.png'),
    alt: 'Zunoon Krishna Festival Celebration',
    title: 'Zunoon Krishna Festival Celebration',
    order: 3,
    publicId: 'zunoon/hero/c6cde022-f7a7-47fd-8ef4-58d86f9b2025',
    createdAt: '2026-11-15T05:16:30.794Z'
  },
  {
    id: '08d45e0c-7a0c-4470-8e04-f3da1b2ec075',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794719750/zunoon/hero/9c906d93-f554-4dfb-b032-1de1146776e3.png'),
    alt: 'Zunoon Donation Drive',
    title: 'Zunoon Donation Drive',
    order: 3,
    publicId: 'zunoon/hero/9c906d93-f554-4dfb-b032-1de1146776e3',
    createdAt: '2026-11-15T05:15:50.999Z'
  },
  {
    id: 'e16bc874-53f4-45dc-b65b-336ce61c6307',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794719800/zunoon/hero/fdf68f16-7a48-4994-a3af-6559756be54c.png'),
    alt: 'Zunoon Cricket Tournament Celebration',
    title: 'Zunoon Cricket Tournament Celebration',
    order: 4,
    publicId: 'zunoon/hero/fdf68f16-7a48-4994-a3af-6559756be54c',
    createdAt: '2026-11-15T05:16:40.993Z'
  },
  {
    id: '2701d830-2508-4ed7-b96b-8daebabd7c27',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794720714/zunoon/hero/6166f580-d2db-4fb6-8e9c-0710e3298add.png'),
    alt: 'Zunoon Business Conference',
    title: 'Zunoon Business Conference',
    order: 5,
    publicId: 'zunoon/hero/6166f580-d2db-4fb6-8e9c-0710e3298add',
    createdAt: '2026-11-15T05:31:55.058Z'
  },
  {
    id: 'a4dc4915-505f-436f-8029-56ceb93dd77e',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794720732/zunoon/hero/5663a66f-a4db-4883-b010-a9318fa079f6.png'),
    alt: 'Zunoon Yoga and Aerobics',
    title: 'Zunoon Yoga and Aerobics',
    order: 6,
    publicId: 'zunoon/hero/5663a66f-a4db-4883-b010-a9318fa079f6',
    createdAt: '2026-11-15T05:32:13.109Z'
  },
  {
    id: '13852913-8c14-47e1-b2b0-d786eeba11b2',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794720870/zunoon/hero/545a19ac-81a0-4358-a8eb-53364409a814.png'),
    alt: 'Zunoon Adventure Explorer',
    title: 'Zunoon Adventure Explorer',
    order: 7,
    publicId: 'zunoon/hero/545a19ac-81a0-4358-a8eb-53364409a814',
    createdAt: '2026-11-15T05:34:31.438Z'
  },
  {
    id: '1a6b3214-a584-4cc7-b2f7-47e3f04f1eed',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794720828/zunoon/hero/30428da0-2eab-4f1f-98c4-00337844b7a0.png'),
    alt: 'Zunoon Women Empowerment Seminar',
    title: 'Zunoon Women Empowerment Seminar',
    order: 7,
    publicId: 'zunoon/hero/30428da0-2eab-4f1f-98c4-00337844b7a0',
    createdAt: '2026-11-15T05:33:48.987Z'
  },
  {
    id: '201c42cf-ca96-41f2-af04-ff321667139d',
    url: optimizeCloudinaryUrl('https://res.cloudinary.com/snzzqy9i/image/upload/v1794720920/zunoon/hero/83edc810-87e1-4f76-8748-714908dfe34c.png'),
    alt: 'Zunoon News Media',
    title: 'Zunoon News Media',
    order: 8,
    publicId: 'zunoon/hero/83edc810-87e1-4f76-8748-714908dfe34c',
    createdAt: '2026-11-15T05:35:21.473Z'
  }
];

