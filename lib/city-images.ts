/** Maps a route's destination (falling back to origin/slug) to a verified photo in /public/img/cities/. */
const CITY_RULES: Array<[RegExp, string]> = [
  [/essaouira|kaouki|bouzerktoune/i, "/img/cities/essaouira.jpg"],
  [/casablanca/i, "/img/cities/casablanca.jpg"],
  [/taghazout|imsouane|oualidia/i, "/img/cities/taghazout.jpg"],
  [/agadir/i, "/img/cities/agadir.jpg"],
  [/merzouga/i, "/img/cities/merzouga.jpg"],
  [/ouzoud/i, "/img/cities/ouzoud.jpg"],
  [/imlil|ourika|setti-?fatma|oukaimeden/i, "/img/cities/imlil.jpg"],
  [/ouarzazate|ben-?haddou|agafay/i, "/img/cities/ouarzazate.jpg"],
  [/fes/i, "/img/cities/fes.jpg"],
  [/marrakech|palmeraie/i, "/img/cities/marrakech.jpg"],
];

export function getCityRouteImage(to: string, from: string, slug: string): string {
  for (const target of [to, slug, from]) {
    for (const [pattern, path] of CITY_RULES) {
      if (pattern.test(target)) return path;
    }
  }
  return "/img/cities/marrakech.jpg";
}
