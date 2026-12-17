// onStartup, not top-level code: MV3 background pages get suspended and
// re-run their top level on wake-up, which would log you out mid-session.
browser.runtime.onStartup.addListener(async () => {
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
});
