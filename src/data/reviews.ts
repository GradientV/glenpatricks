export interface Review {
  /** Short, word for word from the review, cut only at sentence ends (a cut in the middle is marked "…"). */
  quote: string
  author: string
  /** Where it was posted, and roughly when. */
  source: string
  url: string
}

const google = 'https://maps.google.com/?cid=6385330385762004130'

/**
 * Picked for what the bar is known for: Bills fans, the pours and the prices, and the people.
 * Nothing about food (reviews disagree on it) and nothing that names staff.
 * TODO: Phil approves each pick.
 */
export const reviews: readonly Review[] = [
  {
    quote: 'Bills fans there were super fun and nice.',
    author: 'Masked Maniac Reviews',
    source: 'Google',
    url: google,
  },
  {
    quote: 'Our first time but the pours were good as were the prices.',
    author: 'Joel Magloire',
    source: 'Google',
    url: google,
  },
  {
    quote: 'Who doesn’t like an old Irish pub?! People are always cool and friendly.',
    author: 'Niomi Spencer',
    source: 'Google',
    url: google,
  },
]

/** Eat Up New York, "Best Bars in NYC To Watch the Buffalo Bills", Oct 8, 2021. */
export const press = {
  quote: 'A haven for Bills fans and all things Irish, the atmosphere here is as friendly as you’ll find.',
  outlet: 'Eat Up New York',
  title: 'Best Bars in NYC To Watch the Buffalo Bills',
  url: 'https://www.eatupnewyork.com/best-bars-in-nyc-to-watch-the-buffalo-bills/',
}

/** For the parties section: the review that describes one. */
export const partyReview: Review = {
  quote: 'Organized a bday party here! Owners are great!!! … The best party ever!',
  author: 'Barbora Majkusová',
  source: 'Google',
  url: google,
}
