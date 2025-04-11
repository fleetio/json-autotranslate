export type FileType = 'key-based' | 'natural' | 'auto';
export type DirectoryStructure = 'default' | 'ngx-translate';
export interface TranslatableFile {
    relativePath: string;
    originalContent: string;
    type: FileType;
    content: object;
}
export declare const getAvailableLanguages: (directory: string, directoryStructure: DirectoryStructure) => string[];
export declare const detectFileType: (json: any) => FileType;
export declare const loadTranslations: (directory: string, exclude: string | undefined, fileType?: FileType, withArrays?: boolean, recursive?: boolean) => TranslatableFile[];
export declare const ensureDirectoryExists: (filePath: string) => void;
export declare const fixSourceInconsistencies: (directory: string, cacheDir: string, exclude: string | undefined, fileType?: FileType, withArrays?: boolean, recursive?: boolean) => void;
export declare const evaluateFilePath: (directory: string, dirStructure: DirectoryStructure, lang: string) => string;
