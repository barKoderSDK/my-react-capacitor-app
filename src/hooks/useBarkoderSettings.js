import { useCallback } from 'react';
import { Barkoder } from 'barkoder-capacitor';
import { MODES } from '../constants/constants';

export const useBarkoderSettings = (mode, startScanning) => {
  const applySettings = useCallback(
    async (settings) => {
      await Barkoder.setImageResultEnabled({ enabled: true });
      await Barkoder.setBarcodeThumbnailOnResultEnabled({ enabled: true });

      const compositeEnabled = mode === MODES.ANYSCAN ? settings.compositeMode : false;
      await Barkoder.setEnableComposite({ value: compositeEnabled ? 1 : 0 });
      await Barkoder.setPinchToZoomEnabled({ enabled: settings.pinchToZoom });
      await Barkoder.setLocationInPreviewEnabled({ enabled: settings.locationInPreview });
      await Barkoder.setRegionOfInterestVisible({ value: settings.regionOfInterest });

      if (settings.regionOfInterest && mode !== MODES.VIN && mode !== MODES.DPM) {
        await Barkoder.setRegionOfInterest({ left: 5, top: 5, width: 90, height: 90 });
      }

      await Barkoder.setBeepOnSuccessEnabled({ enabled: settings.beepOnSuccess });
      await Barkoder.setVibrateOnSuccessEnabled({ enabled: settings.vibrateOnSuccess });
      await Barkoder.setUpcEanDeblurEnabled({ enabled: settings.scanBlurred });
      await Barkoder.setMisshaped1DEnabled({ enabled: settings.scanDeformed });
      await Barkoder.setCloseSessionOnResultEnabled({ enabled: !settings.continuousScanning });
      await Barkoder.setDecodingSpeed({ value: settings.decodingSpeed });
      await Barkoder.setBarkoderResolution({ value: settings.resolution });

      if (mode === MODES.AR_MODE && settings.arMode !== undefined) {
        await Barkoder.setARMode({ value: settings.arMode });
        if (settings.arLocationType !== undefined) {
          await Barkoder.setARLocationType({ value: settings.arLocationType });
        }
        if (settings.arHeaderShowMode !== undefined) {
          await Barkoder.setARHeaderShowMode({ value: settings.arHeaderShowMode });
        }
        if (settings.arOverlayRefresh !== undefined) {
          await Barkoder.setAROverlayRefresh({ value: settings.arOverlayRefresh });
        }
        if (settings.arDoubleTapToFreeze !== undefined) {
          await Barkoder.setARDoubleTapToFreezeEnabled({ enabled: settings.arDoubleTapToFreeze });
        }
      }

      if (settings.continuousScanning) {
        await Barkoder.setThresholdBetweenDuplicatesScans({ value: settings.continuousThreshold ?? 0 });
      }
    },
    [mode],
  );

  const updateSingleSetting = useCallback(
    async (key, value, currentSettings, clearPauseState) => {
      const nextSettings = { ...currentSettings, [key]: value };
      const refreshScanner = async () => {
        const stopOp = Barkoder.stopScanning();
        await stopOp;
        const startOp = startScanning();
        await startOp;
      };

      switch (key) {
        case 'compositeMode': {
          const compositeEnabled = mode === MODES.ANYSCAN ? value : false;
          await Barkoder.setEnableComposite({ value: compositeEnabled ? 1 : 0 });
          break;
        }
        case 'pinchToZoom':
          await Barkoder.setPinchToZoomEnabled({ enabled: value });
          break;
        case 'locationInPreview':
          await Barkoder.setLocationInPreviewEnabled({ enabled: value });
          break;
        case 'regionOfInterest':
          await Barkoder.setRegionOfInterestVisible({ value: value });
          if (value && mode !== MODES.VIN && mode !== MODES.DPM) {
            await Barkoder.setRegionOfInterest({ left: 5, top: 5, width: 90, height: 90 });
          }
          break;
        case 'beepOnSuccess':
          await Barkoder.setBeepOnSuccessEnabled({ enabled: value });
          break;
        case 'vibrateOnSuccess':
          await Barkoder.setVibrateOnSuccessEnabled({ enabled: value });
          break;
        case 'scanBlurred':
          await Barkoder.setUpcEanDeblurEnabled({ enabled: value });
          break;
        case 'scanDeformed':
          await Barkoder.setMisshaped1DEnabled({ enabled: value });
          break;
        case 'continuousScanning':
          await Barkoder.setCloseSessionOnResultEnabled({ enabled: !value });
          clearPauseState();
          await refreshScanner();
          break;
        case 'decodingSpeed':
          await Barkoder.setDecodingSpeed({ value: value });
          break;
        case 'resolution':
          await Barkoder.setBarkoderResolution({ value: value });
          break;
        case 'arMode':
          await Barkoder.setARMode({ value: value });
          break;
        case 'arLocationType':
          await Barkoder.setARLocationType({ value: value });
          break;
        case 'arHeaderShowMode':
          await Barkoder.setARHeaderShowMode({ value: value });
          break;
        case 'arOverlayRefresh':
          await Barkoder.setAROverlayRefresh({ value: value });
          break;
        case 'arDoubleTapToFreeze':
          await Barkoder.setARDoubleTapToFreezeEnabled({ enabled: value });
          break;
        case 'continuousThreshold':
          await Barkoder.setThresholdBetweenDuplicatesScans({ value: value });
          if (nextSettings.continuousScanning) {
            await refreshScanner();
          }
          break;
        default:
          break;
      }

      return nextSettings;
    },
    [mode, startScanning],
  );

  return {
    applySettings,
    updateSingleSetting,
  };
};
