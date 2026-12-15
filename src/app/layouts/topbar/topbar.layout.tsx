import { useThemeMode } from '@wawjs/react-core';
import type { MenuItem } from '@wawjs/react-prime/menuitem';
import { Menu } from '@wawjs/react-prime/menu';
import { useTranslate } from '@wawjs/react-translate';
import { useRef } from 'react';
import { Link } from 'react-router';
import { useCompany } from '../../feature/company/company.store';

const roundButton =
	'theme-interactive theme-focus inline-flex h-11 items-center justify-center rounded-full text-(--c-text-strong) hover:bg-(--c-bg-tertiary)';

/** Logo, company name, language switch and menu, light and dark mode. */
export function TopbarLayout() {
	const { t, language, languages, setLanguage } = useTranslate();
	const { profile } = useCompany();
	const [mode, setMode] = useThemeMode();
	const menu = useRef<Menu>(null);
	const current = languages.find(item => item.code === language) ?? languages[0];
	const next =
		languages[(languages.findIndex(item => item.code === language) + 1) % languages.length];
	const items: MenuItem[] = languages.map(item => ({
		label: item.nativeName,
		className: item.code === language ? 'font-semibold' : '',
		command: () => void setLanguage(item.code),
		template: (menuItem, options) => (
			<button
				type="button"
				lang={item.htmlLang ?? item.code}
				aria-current={item.code === language ? 'true' : undefined}
				onClick={options.onClick}
				className="theme-interactive theme-focus flex min-h-11 w-full items-center gap-3 rounded-(--radius-btn) px-3 py-2 text-left text-sm text-(--c-text) hover:bg-(--c-bg-tertiary)"
			>
				{item.flag && (
					<img
						src={item.flag}
						alt=""
						width="28"
						height="20"
						className="h-5 w-7 rounded-[4px] border border-black/10 object-cover"
					/>
				)}
				<span className={menuItem.className}>{item.nativeName}</span>
			</button>
		),
	}));

	return (
		<header className="relative z-50 border-b border-(--c-border) bg-(--c-bg-secondary)/95 pt-[env(safe-area-inset-top)] backdrop-blur">
			<div className="mx-auto flex min-h-16 w-full max-w-(--container) items-center justify-between px-4 py-3 sm:px-6">
				<Link
					to="/"
					aria-label={t('Go to home page')}
					className="theme-focus inline-flex min-h-11 min-w-11 items-center gap-3 rounded-(--radius-btn) no-underline"
				>
					<img src={profile.logo} alt="" width="40" height="40" className="h-10 w-auto" />
					<span className="hidden text-sm font-semibold tracking-[0.16em] text-(--c-text-strong) sm:inline">
						{profile.name}
					</span>
				</Link>

				<div className="flex items-center gap-2">
					<div className="flex items-center gap-1 rounded-full border border-(--c-border) bg-(--c-bg-primary) p-1 shadow-(--shadow-sm)">
						{next && current && (
							<button
								type="button"
								aria-label={`${t('Switch language to')} ${next.nativeName}`}
								className={`${roundButton} gap-2 px-3`}
								onClick={() => void setLanguage(next.code)}
							>
								{current.flag && (
									<img
										src={current.flag}
										alt={current.nativeName}
										width="28"
										height="20"
										className="h-5 w-7 rounded-[4px] border border-black/10 object-cover"
									/>
								)}
							</button>
						)}
						<button
							type="button"
							aria-label={t('Open language menu')}
							aria-haspopup="menu"
							aria-controls="topbar-language-menu"
							className={`${roundButton} w-11`}
							onClick={event => menu.current?.toggle(event)}
						>
							<span
								className="material-symbols-outlined text-[20px]"
								aria-hidden="true"
							>
								arrow_drop_down
							</span>
						</button>
						<Menu
							ref={menu}
							id="topbar-language-menu"
							model={items}
							popup
							unstyled
							popupAlignment="right"
							pt={{
								root: {
									className:
										'z-50 mt-2 min-w-48 rounded-2xl border border-(--c-border) bg-(--c-bg-primary) p-1 shadow-(--shadow-md)',
								},
								menu: { className: 'm-0 list-none p-0 outline-none' },
							}}
						/>
					</div>

					<button
						type="button"
						aria-label={t(
							mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
						)}
						className={`${roundButton} w-11 border border-(--c-border) bg-(--c-bg-primary)`}
						onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
					>
						{/* Both icons are rendered; CSS shows the one for <html data-mode>, which the inline script in
						    index.html sets before first paint, so the pre-rendered icon is never wrong. */}
						<span
							className="topbar-mode-icon-light material-symbols-outlined text-[22px]"
							aria-hidden="true"
						>
							dark_mode
						</span>
						<span
							className="topbar-mode-icon-dark material-symbols-outlined text-[22px]"
							aria-hidden="true"
						>
							light_mode
						</span>
					</button>
				</div>
			</div>
		</header>
	);
}
