export default {
  concurrency: 1,
  timeout: 10000,
  recurse: true,
  markdown: true,
  retry: true,
  retryErrors: true,
  skip: [
    // Used in 2018-2019 posts and on the railway and road traffic pages. Works locally; the reason for skipping is not recorded (DPO-1006).
    "https://jsfiddle.net",
    // News from 2017-2022 is skipped as a whole (added in DPO-1006, reason not recorded).
    "^https://www.digitraffic.fi/tiedotteet/(2017|2018|2019|2020|2021|2022)/",
    "^https://www.digitraffic.fi/en/news/(2017|2018|2019|2020|2021|2022)/",
    // In the footer. Works locally; the reason for skipping is not recorded.
    "https://digitransit.fi",
    // Old test page of the status service. It no longer exists. Linked from the 2024-03-08 post.
    "https://status-test.digitraffic.fi",
    // API base path in statuspage posts. Returns 404 on its own.
    "https://status.digitraffic.fi/api/",
    // The page was removed (DPO-2551). The address redirects to the railway page. Kept in old posts.
    "https://rata.digitraffic.fi/vuosisuunnitelmat/",
    // Social media links in the footer. Facebook works locally; Instagram redirects to a login page.
    "https://www.facebook.com/FintrafficFI",
    "https://www.instagram.com/fintraffic_stories_fi",
    // No longer exists. Linked from the Liipi development pages.
    "https://liipi.hsl.fi/hubs",
    // In the Wget section of the instructions page. gnu.org has answered 403 to automated requests, though it opens in a browser.
    "https://www.gnu.org/software/wget/",
    // No longer exists. Linked from the Open311 development pages.
    "https://liikenne.palautevayla.fi/feedback",
    // Returns 403 to GitHub Actions, but opens in a browser and locally.
    "https://sky.fintraffic.fi/",
    // Retired endpoint.
    "https://meri.digitraffic.fi/api/sse/v1/measurements",
    // Deprecated APIs (see /tuki/rajapintojen-muutokset/). They can be removed at any time.
    "^https://tie\\.digitraffic\\.fi/api/weather/v1/",
    "^https://tie\\.digitraffic\\.fi/api/traffic-message/v1/",
    "^https://tie\\.digitraffic\\.fi/api/traffic-message/v2/.*datex2-2\\.2\\.3\\.xml",
    "^https://meri\\.digitraffic\\.fi/api/port-call/v1/",
  ],
};
