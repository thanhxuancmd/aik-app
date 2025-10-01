export interface AvatarFragment {
  url: string
  alt?: string | null
  className?: string
}

export interface AuthorFragment {
  _id: string
  _title: string
  image: {
    url: string
    alt?: string | null
    width: number
    height: number
  }
}
