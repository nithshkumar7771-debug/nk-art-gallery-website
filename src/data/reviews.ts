export type Review = {
  id: string
  /** false = no verified review yet; modal shows the honest empty state instead of these fields. */
  isPublished: boolean
  name: string
  city: string
  rating: number
  date: string
  review: string
  portraitImage?: string
}

/**
 * No real reviews yet — every entry is unpublished, so the modal shows
 * only the honest "not yet available" state (no fake names/cities/dates/
 * quotes). When a real review is ready, set isPublished: true and fill in
 * name/city/rating/date/review (and optionally portraitImage); the modal
 * will render the real content automatically without any UI changes.
 * Eventually this array can be replaced by an admin panel/API response
 * with the same shape.
 */
export const REVIEWS: Review[] = [
  {
    id: 'review-1',
    isPublished: false,
    name: '',
    city: '',
    rating: 0,
    date: '',
    review: '',
  },
  {
    id: 'review-2',
    isPublished: false,
    name: '',
    city: '',
    rating: 0,
    date: '',
    review: '',
  },
  {
    id: 'review-3',
    isPublished: false,
    name: '',
    city: '',
    rating: 0,
    date: '',
    review: '',
  },
]
