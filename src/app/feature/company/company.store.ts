import { buildRouteMeta, type DefaultSeoProfile } from '@wawjs/react-default';
import type { PageMetaData } from '@wawjs/react-core';
import { useTranslate } from '@wawjs/react-translate';
import { useMemo } from 'react';
import { companyProfile } from './company.data';
import type { CompanyProfile, CompanyText } from './company.interface';
import { companyText, toSeoProfile } from './company.utils';

export interface CompanyState {
	profile: CompanyProfile;
	/** The texts in the current language. */
	text: CompanyText;
	seo: DefaultSeoProfile;
	/** The `PageMeta` props of a route in the current language. */
	routeMeta: (path: string) => PageMetaData;
}

/** The company in the current language. It changes when the visitor switches the language. */
export function useCompany(): CompanyState {
	const { language, defaultLanguage } = useTranslate();

	return useMemo(() => {
		const text = companyText(companyProfile, language, defaultLanguage);
		const seo = toSeoProfile(companyProfile, text, language);

		return {
			profile: companyProfile,
			text,
			seo,
			routeMeta: (path: string) => buildRouteMeta(seo, path),
		};
	}, [language, defaultLanguage]);
}
