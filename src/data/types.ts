export type MediaItem =
  | { type: 'image'; src: string; caption: string; w: number; h: number }
  | { type: 'video'; src: string; poster: string; caption: string; w?: number; h?: number; silent?: boolean }

export type Cover =
  | { type: 'image'; src: string; w: number; h: number }
  | { type: 'video'; src: string; poster: string }
  | { type: 'wordmark'; text: string }

export type Project = {
  id: string
  title: string
  category: string
  kind: string
  summary: string
  description: string
  highlights: string[]
  cover: Cover
  media: MediaItem[]
  accent: string
  /** Optional, only when supplied: */
  year?: string
  tech?: string[]
}
