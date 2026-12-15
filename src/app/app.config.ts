import type { TranslateConfig } from '@wawjs/react-translate';
import { environment } from '../environments/environment';
import en from '../i18n/en.json';
import ua from '../i18n/ua.json';

/**
 * Translations: the English source text is the key (`en.json` stays empty). Both dictionaries are small, so both
 * are bundled: the pre-rendered HTML is in the default language and switching needs no request.
 */
export const translateConfig: TranslateConfig = {
	languages: environment.languages,
	defaultLanguage: environment.defaultLanguage,
	translations: { ua, en },
};
