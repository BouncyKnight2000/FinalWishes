/**
 * Lightweight module-level store for passing selected songs / readings
 * back from SelectMusic / SelectReading to FuneralPreferences.
 *
 * Using a module store + navigation.goBack() is the safest pattern in
 * React Navigation because navigate() can push a NEW screen instance,
 * whereas goBack() always returns to the already-mounted parent screen.
 */

let _pendingSongs: any[] | null = null;
let _pendingReadings: any[] | null = null;

export const funeralSelectStore = {
  setPendingSongs: (songs: any[]) => {
    _pendingSongs = songs;
  },
  consumeSongs: (): any[] | null => {
    const val = _pendingSongs;
    _pendingSongs = null;
    return val;
  },

  setPendingReadings: (readings: any[]) => {
    _pendingReadings = readings;
  },
  consumeReadings: (): any[] | null => {
    const val = _pendingReadings;
    _pendingReadings = null;
    return val;
  },
};
