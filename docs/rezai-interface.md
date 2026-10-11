# RezAI interface

The authenticated `/api/chat` endpoint continues to handle responses, quotas and
encrypted persistence. The redesign adds no paid calls, web search, research
controls or simulated uploads.

`components/ui/ai-assistant-interface.tsx` provides the personalized welcome and
request modes. `lib/rezai-prompts.ts` adds Code, Explain and Write instructions to
the outgoing user message. The visible transcript retains the original request.
Recent context is bounded to the existing API limits. Session history is separated
by account, and pending requests are cancelled when the account changes.

## Dictation

`components/ui/rezai-dictation.tsx` detects standard or prefixed SpeechRecognition
in a secure context. Permissions-Policy allows the microphone only for the site's
own origin. Recognition starts on a button click with browser permission. Closing
the widget aborts recognition and removes its callbacks. Final results append to
the draft without sending. Editing and sending are locked while listening.

The language menu requests Romanian, English, German, French, Spanish, Italian,
Portuguese, Ukrainian, Arabic, Chinese or Japanese. Availability and accuracy
depend on the browser service. Unsupported browsers keep typed input. Permission,
silence, language and service errors have localized recovery messages.

There is no paid transcription integration. Audio may be processed by the browser
provider rather than locally; the composer discloses this before use. See
[MDN SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition).

## Verification

- `node --test scripts/test-rezai.cjs`: templates, final/interim results,
  cancellation, permission/service/language errors and unsupported browsers.
- Browser integration with mocked Auth/profile, chat and recognition services:
  RO/EN greeting, selected template in the widget's request, markdown code response,
  new chat, dictation append without sending, close cancellation, mobile/desktop.
- Real microphone recognition and language accuracy require manual testing on
  supported devices with the provider reachable. Mocks do not establish real
  recognition quality. These tests make no paid model requests.
