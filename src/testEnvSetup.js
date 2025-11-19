// src/testEnvSetup.js
// Runs BEFORE any module imports in Jest (configured via jest.config.cjs -> setupFiles).
// Provide low-level polyfills required by MSW and related libs.

console.log('>>> testEnvSetup.js executing (polyfills) <<<');

//
// 1) TextEncoder / TextDecoder
//
try {
  // use require so this file runs both in CJS and ESM-loading Jest contexts
  const { TextEncoder, TextDecoder } = require('util');
  if (typeof global.TextEncoder === 'undefined')
    global.TextEncoder = TextEncoder;
  if (typeof global.TextDecoder === 'undefined')
    global.TextDecoder = TextDecoder;
  console.log('TextEncoder/TextDecoder polyfilled (if needed)');
} catch (e) {
  // ignore
}

//
// 2) Web Streams (TransformStream, ReadableStream, WritableStream)
//
try {
  const {
    TransformStream,
    ReadableStream,
    WritableStream,
  } = require('stream/web');
  if (typeof global.TransformStream === 'undefined')
    global.TransformStream = TransformStream;
  if (typeof global.ReadableStream === 'undefined')
    global.ReadableStream = ReadableStream;
  if (typeof global.WritableStream === 'undefined')
    global.WritableStream = WritableStream;
  console.log('Using built-in stream/web polyfill');
} catch (err) {
  try {
    const ponyfill = require('web-streams-polyfill/ponyfill');
    const { TransformStream, ReadableStream, WritableStream } = ponyfill;
    if (typeof global.TransformStream === 'undefined')
      global.TransformStream = TransformStream;
    if (typeof global.ReadableStream === 'undefined')
      global.ReadableStream = ReadableStream;
    if (typeof global.WritableStream === 'undefined')
      global.WritableStream = WritableStream;
    console.log('Using web-streams-polyfill ponyfill');
  } catch (err2) {
    console.error(
      'web-streams-polyfill not installed and stream/web not available. Install with: npm i -D web-streams-polyfill'
    );
    throw err2;
  }
}

//
// 3) BroadcastChannel minimal stub for MSW (no-op implementation sufficient for tests)
//
if (typeof global.BroadcastChannel === 'undefined') {
  class BroadcastChannel {
    constructor(name) {
      this.name = name;
      this._listeners = new Set();
    }
    postMessage(msg) {
      // no-op in JSDOM/Jest environment
      // optionally, could call listeners in-process, but MSW doesn't require cross-process semantics
      for (const l of this._listeners) {
        try {
          l({ data: msg });
        } catch (e) {
          // ignore listener errors
        }
      }
    }
    addEventListener(type, cb) {
      if (type === 'message' && typeof cb === 'function') {
        this._listeners.add(cb);
      }
    }
    removeEventListener(type, cb) {
      if (type === 'message' && typeof cb === 'function') {
        this._listeners.delete(cb);
      }
    }
    close() {
      this._listeners.clear();
    }
  }

  global.BroadcastChannel = BroadcastChannel;
  console.log('BroadcastChannel stub installed');
} else {
  console.log('BroadcastChannel already present');
}
