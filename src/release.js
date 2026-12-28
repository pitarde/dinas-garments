export const asset = (path) => import.meta.env.BASE_URL + path;

const release = import.meta.env.VITE_ANDROID_DOWNLOAD_URL?.trim();

export const isLocalApk = /^\.\/downloads\/[\w.-]+\.apk$/i.test(release ?? '');

/** The newest app, or null while there is no release. */
export const downloadUrl = isLocalApk
  ? asset(release.slice(2))
  : /^https:\/\/[^\s]+$/i.test(release ?? '') ? release : null;

export const isPlay = downloadUrl !== null
  && new URL(downloadUrl, window.location.href).hostname === 'play.google.com';

/** For example "1.0.5"; empty when it is not known. */
export const appVersion = __APP_VERSION__;
