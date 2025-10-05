
export interface Topic {
  id: string;
  title: string;
  prompt: string;
}

export const TOPICS: Topic[] = [
  {
    id: 'twitter',
    title: 'Design Twitter',
    prompt: 'Design a system like Twitter, focusing on the news feed and posting tweets.',
  },
  {
    id: 'url-shortener',
    title: 'Design a URL Shortener',
    prompt: 'Design a URL shortening service like TinyURL.',
  },
  {
    id: 'distributed-cache',
    title: 'Design a Distributed Cache',
    prompt: 'Design a distributed caching system like Redis or Memcached.',
  },
  {
    id: 'web-crawler',
    title: 'Design a Web Crawler',
    prompt: 'Design a scalable web crawler that can index the entire web.',
  },
  {
    id: 'notification-service',
    title: 'Design a Notification Service',
    prompt: 'Design a service that can send push notifications, emails, and SMS messages.',
  },
  {
    id: 'rate-limiter',
    title: 'Design an API Rate Limiter',
    prompt: 'Design a system to limit the rate of incoming API requests.',
  },
  {
    id: 'youtube',
    title: 'Design YouTube',
    prompt: 'Design a video streaming platform like YouTube, focusing on video upload and playback.',
  },
  {
    id: 'google-docs',
    title: 'Design Google Docs',
    prompt: 'Design a collaborative real-time editing service like Google Docs.',
  },
];
