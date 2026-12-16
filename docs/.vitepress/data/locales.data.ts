import { localeDirectoryRows, type DirectoryRow } from './localeDirectory';

export declare const data: DirectoryRow[];

// Build metadata once so the browser only loads word tables for selected locales.
export default {
  load() {
    return localeDirectoryRows;
  },
};
