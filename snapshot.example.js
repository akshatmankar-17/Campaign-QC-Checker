/*
  Copy this file to snapshot.js (same folder as index.html) and fill it in.
  snapshot.js is git-ignored so your account IDs and campaign names are not published.
  Without snapshot.js the page still works: the account and campaign boxes are plain text inputs.

  Shape:
    generated: a date string shown on the page
    accounts[]: id (as returned by the Meta tool), name, enabled (true if Ads MCP is enabled)
    campaigns[]: [campaignId, campaignName, statusLabel]
*/
window.META_SNAPSHOT = {
  generated: "2026-11-26",
  accounts: [
    {
      id: "act_1234567890",
      name: "Example account",
      enabled: true,
      campaigns: [
        ["1200000000000001", "Example campaign A", "ACTIVE"],
        ["1200000000000002", "Example campaign B", "PAUSED"]
      ]
    }
  ]
};
