/* GroomDay's existing GDBK1 / JSON formats. Read-only, no network or storage. */
(function (root) {
  'use strict';
  const MAGIC = [71, 68, 66, 75, 49, 10];
  const MAX_HEADER = 16 * 1024 * 1024;
  const MAX_PROBES = 2000;
  class CheckError extends Error {
    constructor(code) { super(code); this.code = code; }
  }
  function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
  function decode(bytes) {
    try { return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
    catch (_) { throw new CheckError('not-json'); }
  }
  function daybook(header) {
    if (!object(header)) throw new CheckError('not-book');
    if (header.kind && header.kind !== 'groomday.backup') throw new CheckError('unsupported');
    if (header.kind === 'groomday.backup' && header.version !== 1) throw new CheckError('unsupported');
    const data = header.kind === 'groomday.backup' ? header.data : header;
    const keys = ['clients', 'services', 'appointments'];
    if (!object(data) || !keys.some(key => Object.prototype.hasOwnProperty.call(data, key))) throw new CheckError('not-book');
    for (const key of keys) {
      if (data[key] != null && (!Array.isArray(data[key]) || data[key].some(value => !object(value)))) throw new CheckError('not-book');
    }
    return data;
  }
  function references(data) {
    const names = new Set();
    for (const visit of data.appointments || []) {
      for (const key of ['beforePhoto', 'afterPhoto']) {
        if (typeof visit[key] === 'string' && visit[key].trim()) names.add(visit[key].trim());
      }
    }
    return names;
  }
  async function inspect(file, options = {}) {
    if (!file || !Number.isSafeInteger(file.size) || file.size <= 0) throw new CheckError('empty');
    const checkCancelled = () => { if (options.signal && options.signal.aborted) throw new CheckError('cancelled'); };
    async function read(start, end) {
      checkCancelled();
      return new Uint8Array(await file.slice(start, end).arrayBuffer());
    }
    const prefix = await read(0, Math.min(10, file.size));
    const bundle = prefix.length >= 6 && MAGIC.every((value, index) => prefix[index] === value);
    let header, payloadStart = 0;
    if (bundle) {
      if (prefix.length < 10) throw new CheckError('truncated-header');
      const length = new DataView(prefix.buffer, prefix.byteOffset, prefix.byteLength).getUint32(6, false);
      if (!length || length > MAX_HEADER || length + 10 > file.size) throw new CheckError('truncated-header');
      header = decode(await read(10, 10 + length));
      payloadStart = 10 + length;
    } else {
      if (file.size > MAX_HEADER) throw new CheckError('too-large-json');
      header = decode(await read(0, file.size));
    }
    const data = daybook(header);
    const refs = references(data);
    const table = bundle && Array.isArray(header.photos) ? header.photos : [];
    const entries = [], tableNames = new Set();
    let offset = payloadStart, duplicateNames = 0;
    for (const entry of table) {
      if (!object(entry) || typeof entry.name !== 'string' || !entry.name.trim() || !Number.isSafeInteger(entry.length) || entry.length < 0) throw new CheckError('bad-photo-table');
      if (!Number.isSafeInteger(offset + entry.length) || offset + entry.length > file.size) throw new CheckError('truncated-photos');
      const name = entry.name.trim();
      if (tableNames.has(name)) duplicateNames++;
      tableNames.add(name); entries.push({ name, length: entry.length, offset }); offset += entry.length;
    }
    const probeAll = entries.length <= MAX_PROBES;
    let paddedPhotos = 0, checkedPhotos = 0;
    const presentNames = new Set();
    if (probeAll) {
      for (const entry of entries) {
        const bytes = await read(entry.offset, entry.offset + Math.min(entry.length, 16));
        if (!bytes.length || bytes.every(value => value === 0)) paddedPhotos++;
        else presentNames.add(entry.name);
        checkedPhotos++;
        if (options.onProgress) options.onProgress(checkedPhotos, entries.length);
      }
    }
    checkCancelled();
    const absentReferences = [...refs].filter(name => !tableNames.has(name)).length;
    const missingReferences = probeAll ? [...refs].filter(name => !presentNames.has(name)).length : absentReferences;
    const exported = typeof header.exportedAt === 'string' ? Date.parse(header.exportedAt) : NaN;
    return Object.freeze({
      format: bundle ? 'gdbak' : 'json',
      clients: (data.clients || []).length, services: (data.services || []).length,
      appointments: (data.appointments || []).length,
      exportedAt: Number.isFinite(exported) ? new Date(exported).toISOString() : null,
      referencedPhotos: refs.size, photoEntries: entries.length,
      checkedPhotos, paddedPhotos, missingReferences,
      allPhotoStartsChecked: probeAll,
      duplicatePhotoNames: duplicateNames,
      trailingBytes: bundle ? file.size - offset : 0,
      imageContentDecoded: false,
    });
  }
  function sample() {
    const header = { kind: 'groomday.backup', version: 1, exportedAt: '2026-12-24T10:00:00Z',
      data: { version: 1, clients: [{ id: 'sample-a' }, { id: 'sample-b' }], services: [{ id: 'sample-service' }],
        appointments: [{ beforePhoto: 'sample-before.jpg' }, { afterPhoto: 'sample-after.jpg' }, {}] },
      photos: [{ name: 'sample-before.jpg', length: 32 }, { name: 'sample-after.jpg', length: 16 }] };
    const json = new TextEncoder().encode(JSON.stringify(header));
    const bytes = new Uint8Array(10 + json.length + 48);
    bytes.set(MAGIC); new DataView(bytes.buffer).setUint32(6, json.length, false); bytes.set(json, 10);
    bytes[10 + json.length] = 255; bytes[11 + json.length] = 216;
    return new Blob([bytes]);
  }
  const api = Object.freeze({ inspect, sample, CheckError, MAX_HEADER, MAX_PROBES });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GroomDayBackupCheck = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
