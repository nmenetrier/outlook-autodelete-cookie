// onStartup, not top-level code: MV3 background pages get suspended and
// re-run their top level on wake-up, which would log you out mid-session.
browser.runtime.onStartup.addListener(async () => {
  await closeOutlookTabs(); // first, so open pages can't re-set cookies
  await deleteOutlookCookies();
});

async function closeOutlookTabs() {
  // Host permission is enough to match these URLs; no "tabs" permission needed.
  const tabs = await browser.tabs.query({ url: "*://*.outlook.cloud.microsoft/*" });
  if (!tabs.length) return;

  // Closing every tab of a window closes the window (and Firefox, if it's the
  // last one), so keep a blank tab in any window we'd otherwise empty.
  for (const windowId of new Set(tabs.map((t) => t.windowId))) {
    const all = await browser.tabs.query({ windowId });
    if (all.every((t) => tabs.some((o) => o.id === t.id))) {
      await browser.tabs.create({ windowId });
    }
  }
  await browser.tabs.remove(tabs.map((t) => t.id));
}

async function deleteOutlookCookies() {
  const cookies = await browser.cookies.getAll({
    domain: "outlook.cloud.microsoft", // also matches subdomains
    firstPartyDomain: null, // works with first-party isolation on or off
    partitionKey: {}, // include partitioned (Total Cookie Protection) cookies
  });
  for (const c of cookies) {
    await browser.cookies.remove({
      url: `https://${c.domain.replace(/^\./, "")}${c.path}`,
      name: c.name,
      storeId: c.storeId,
      firstPartyDomain: c.firstPartyDomain,
      partitionKey: c.partitionKey,
    });
  }
}
