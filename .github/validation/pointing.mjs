// The same contract is enforced by gather at import, on this exact source commit.
export function validatePointing(bytes) {
  if (bytes.length > 16 * 1024) throw new Error('pointing.json exceeds 16 KiB');
  const manifest = JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes));
  function fields(object, allowed) {
    return object && typeof object === 'object' && !Array.isArray(object) &&
      Object.keys(object).length === allowed.length && allowed.every(key => Object.hasOwn(object, key));
  }
  if (!fields(manifest, ['frame', 'targets']) || manifest.frame !== 'ICRS' ||
      !Array.isArray(manifest.targets) || manifest.targets.length < 1 || manifest.targets.length > 32) {
    throw new Error('pointing.json needs frame ICRS and 1–32 targets');
  }
  for (const [index, t] of manifest.targets.entries()) {
    if (!fields(t, ['name', 'ra_deg', 'dec_deg']) ||
        typeof t.name !== 'string' || !t.name.trim() || [...t.name].length > 100 ||
        /\p{Cc}/u.test(t.name) || !Number.isFinite(t.ra_deg) || t.ra_deg < 0 || t.ra_deg >= 360 ||
        !Number.isFinite(t.dec_deg) || t.dec_deg < -90 || t.dec_deg > 90) {
      throw new Error('pointing.json target ' + (index + 1) + ': supply a 1–100 character name and numeric degrees, 0 <= ra_deg < 360, -90 <= dec_deg <= 90');
    }
  }
}
