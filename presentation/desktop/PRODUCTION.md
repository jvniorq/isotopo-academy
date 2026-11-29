# Isótopo — Desktop film
## Brief and execution
Autonomous continuation of the user's existing video request. Public course site for nuclear engineering students B25.
1920×1080, 30fps, 72 seconds, nine eight-second chapters, 75 BPM original score, synthetic Spanish Peruvian narration.
Only GitHub Actions generates, captures and encodes files. Nothing installed or downloaded on the user's computer.
Existing site and vertical film remain unchanged. Public anonymous data only. Registration form is displayed without submitting it.
## Brand and direction
Petroleum #0b2029, mint #afe4ca, paper #f6f8f5; existing General Sans typography.
Clean technical keynote with orbital motif and soft single light reveal. Left editorial rail, real desktop UI at right.
Existing approved brand provides the styleframe baseline; contact-sheet QA accompanies final output.
Motion is deterministic frame-index driven. Camera settles after entrance to preserve readability.
## Storyboard
0–8 Home: luminous reveal and gentle pull-in.
8–16 Iso: study and celebration states.
16–24 Catalogue: forty courses, grid rise.
24–32 Search: topic input then free-cost results.
32–40 Detail: course overview and topics.
40–48 Specialties: seven areas.
48–56 Routes: suggested route then saved courses.
56–64 Account: empty registration form, no real user data.
64–72 Closing: orbital identity, website address, Karla Aramburú credit.
## References and actual use
- Lemo Opuscar, Dark Tech Keynote / Swiss Motion: art-direction references for grid, hierarchy, restrained light and timed reveals. Original canvas implementation, not copied demo assets.
  https://github.com/lemomo-ai/lemo-opuscar
- Video Shotcraft: studied spotlight-hero-card recipe and exact SpotlightHeroCard.tsx demo. Adapted the spotlight→settle idea to a real desktop screen; not a full reconstruction of its floating-card recipe. No upstream demo code or artwork redistributed.
  https://github.com/Vincentwei1021/video-shotcraft
- Librosa 0.11: analyzes the original music beat grid. ISC.
  https://github.com/librosa/librosa
- edge-tts: generates synthetic es-PE-CamilaNeural narration from the public promotional script. No voice cloning.
  https://github.com/rany2/edge-tts
Other requested repos evaluated: Spark requires Gaussian splat content; After Effects MCP requires Adobe; Rapier's collision physics do not explain this interface; React Postprocessing targets a React/Three scene; LYGIA shader stack would add unnecessary GPU complexity; cartoon base introduces another mascot; prompt/showcase collections and OpenMontage are references rather than production dependencies.
## Audio
Original algorithmic composition (electric-key seventh chords, bass, swung drums and restrained pentatonic melody), seed 2501. No sampled commercial music.
Voice generated sentence by sentence and aligned to chapters, with measured fit rather than truncation.
Music ducks under narration. Mix normalized to -16 LUFS, -1.5 dBTP target.
Main film and identical-picture narration-only version supplied. SRT and source code included.
## Verification
CI checks codec, resolution, duration, audio stream and file size under Cloudflare's 25 MiB asset limit.
Visual contact sheet exported at one settled frame per chapter; browser playback checked before delivery.

## Review corrections
Real recorded Iso animation replaces static poses. Internal state changes dissolve over 0.65 seconds. Additional QA frames at 13, 29, 37, 53 seconds; measured loudness and true peak validated on final AAC export.
