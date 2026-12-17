import {
  Code,
  DevToLogo,
  DiscordLogo,
  EnvelopeSimple,
  GithubLogo,
  GlobeSimple,
  InstagramLogo,
  LinkedinLogo,
  MastodonLogo,
  MediumLogo,
  SpotifyLogo,
  StackOverflowLogo,
  ThreadsLogo,
  TwitchLogo,
  XLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { AboutSocialIcon } from "@/lib/about";

export const socialIcons = {
  github: GithubLogo,
  youtube: YoutubeLogo,
  linkedin: LinkedinLogo,
  medium: MediumLogo,
  devto: DevToLogo,
  leetcode: Code,
  discord: DiscordLogo,
  x: XLogo,
  instagram: InstagramLogo,
  mastodon: MastodonLogo,
  threads: ThreadsLogo,
  twitch: TwitchLogo,
  stackoverflow: StackOverflowLogo,
  spotify: SpotifyLogo,
  website: GlobeSimple,
  email: EnvelopeSimple,
} satisfies Record<AboutSocialIcon, typeof GithubLogo>;

export function getSocialIcon(icon: string): typeof GithubLogo {
  return socialIcons[icon as AboutSocialIcon] ?? GlobeSimple;
}
