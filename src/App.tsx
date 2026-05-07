import { useState } from 'react'
import {
	IconArrowRight,
	IconChevronDown,
	IconClock,
	IconSeed,
	IconWhisper,
	IconBriefcase,
	IconLightbulb,
	IconHourglass,
	IconHeart,
	IconChat,
	IconCheck,
	IconGift,
	IconWhatsApp,
	IconTelegram,
} from './icons'

// ─── CTA targets ─────────────────────────────────────────────
// Replace these with your actual group invites before going live.
const WHATSAPP_HREF = 'https://chat.whatsapp.com/DfqTQkuZQnNH59IdxJ5nNK'
const TELEGRAM_HREF = 'https://t.me/coachyoungmoney'

// ─── Content arrays ──────────────────────────────────────────

const WHY_NOW = [
	{
		title: 'Time vs. money',
		body: "You only have so much of one. The other can keep working when you're not.",
		Icon: IconClock,
	},
	{
		title: 'Quietly, daily',
		body: 'Small movements, compounding. The kind of thing that looks boring on day one and obvious on day ninety.',
		Icon: IconSeed,
	},
	{
		title: "It's not a secret",
		body: "It's just not loud. The people doing this don't post about it. They share it in rooms like this one.",
		Icon: IconWhisper,
	},
] as const

const WHO_ITS_FOR = [
	{
		title: 'Busy professionals',
		body: "Who don't have hours to learn a new skill from scratch.",
		Icon: IconBriefcase,
	},
	{
		title: 'Curious minds',
		body: 'Who notice when the rules of money quietly change.',
		Icon: IconLightbulb,
	},
	{
		title: 'Long-game thinkers',
		body: "Who'd rather build something boring that compounds than something exciting that doesn't.",
		Icon: IconHourglass,
	},
	{
		title: 'Anyone tired of grinding',
		body: 'And ready for their money to start carrying some of the weight.',
		Icon: IconHeart,
	},
] as const

const TRUST = [
	{
		Icon: IconChat,
		big: 'Real conversations',
		cap: "Daily Q&A with people who've been doing this for months.",
	},
	{
		Icon: IconCheck,
		big: 'No fluff',
		cap: "If something doesn't work, you'll hear that too.",
	},
	{
		Icon: IconGift,
		big: 'Free to join',
		cap: 'Decide if it’s for you after you see what’s inside.',
	},
] as const

const FAQ = [
	{
		q: 'Is this free?',
		a: 'Joining the group is free. You can leave at any time.',
	},
	{
		q: 'Will I be spammed?',
		a: 'No. The group has rules. Sales pitches are removed.',
	},
	{
		q: 'What happens after I join?',
		a: 'You read, you ask questions, you decide what (if anything) to do next. No one will pressure you.',
	},
	{
		q: 'Why isn’t this more public?',
		a: 'Because the people who already know it works prefer to keep it focused. When too many curious-but-uncommitted people pile in, it gets noisy.',
	},
	{
		q: 'Is this a course, MLM, or pyramid?',
		a: "No. There's nothing to recruit, no levels, no upline. The group exists to share information, not to sell access.",
	},
] as const

// ─── Reusable CTA buttons ────────────────────────────────────

function WhatsAppButton({ size = 'md' }: { size?: 'md' | 'lg' }) {
	const big = size === 'lg'
	return (
		<a
			href={WHATSAPP_HREF}
			target="_blank"
			rel="noopener noreferrer"
			className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white font-bold transition shadow-[0_0_40px_rgba(37,211,102,0.3)] hover:shadow-[0_0_60px_rgba(37,211,102,0.45)] hover:-translate-y-0.5 ${
				big ? 'h-13 sm:h-14 px-7 sm:px-9 text-base' : 'h-12 sm:h-14 px-5 sm:px-7 text-[15px] sm:text-base'
			}`}
		>
			<IconWhatsApp className={big ? 'size-5' : 'size-4 sm:size-5'} />
			Join WhatsApp Group
			<IconArrowRight className="size-4" />
		</a>
	)
}

function TelegramButton({ size = 'md' }: { size?: 'md' | 'lg' }) {
	const big = size === 'lg'
	return (
		<a
			href={TELEGRAM_HREF}
			target="_blank"
			rel="noopener noreferrer"
			className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#2AABEE] to-[#229ED9] text-white font-bold transition shadow-[0_0_40px_rgba(42,171,238,0.3)] hover:shadow-[0_0_60px_rgba(42,171,238,0.45)] hover:-translate-y-0.5 ${
				big ? 'h-13 sm:h-14 px-7 sm:px-9 text-base' : 'h-12 sm:h-14 px-5 sm:px-7 text-[15px] sm:text-base'
			}`}
		>
			<IconTelegram className={big ? 'size-5' : 'size-4 sm:size-5'} />
			Join Telegram Group
			<IconArrowRight className="size-4" />
		</a>
	)
}

// ─── Page ────────────────────────────────────────────────────

export function App() {
	const [openFaq, setOpenFaq] = useState<number>(0)

	return (
		<div className="text-[var(--color-fg)]">
			{/* ─── Header (truly anonymous: just a mark, no text) ─── */}
			<header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[#0a0d0c]/80 backdrop-blur">
				<div className="mx-auto max-w-[1180px] px-5 sm:px-8 h-14 flex items-center">
					<div className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-strong)] shadow-[0_0_12px_var(--color-brand-glow)]">
						<span className="size-2.5 rounded-full bg-[#052e1f]" />
					</div>
				</div>
			</header>

			{/* ─── Hero ─── */}
			<section className="relative overflow-hidden">
				<div aria-hidden className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[600px]" />
				<div className="relative mx-auto max-w-[1180px] px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-24">
					<div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-panel)] px-3 py-1.5 text-[11px] font-medium text-[var(--color-fg-mute)] mb-6">
						<span className="size-1.5 rounded-full bg-[var(--color-brand)] shadow-[0_0_8px_var(--color-brand-glow)] animate-brand-pulse" />
						Most people are sleeping on this
					</div>

					<h1 className="text-[clamp(34px,6vw,68px)] font-extrabold tracking-[-0.025em] leading-[1.05]">
						What if your money worked
						<br />
						<span className="text-gradient-brand">while you slept?</span>
					</h1>

					<p className="mt-5 sm:mt-7 text-base sm:text-lg lg:text-xl text-[var(--color-fg-mute)] max-w-2xl">
						There's a quieter way to grow what you already have. Most people don't
						know about it. The ones who do, talk in private groups. Join one — see
						for yourself.
					</p>

					<div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3">
						<WhatsAppButton />
						<TelegramButton />
					</div>

					<div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[12px] sm:text-[13px] text-[var(--color-fg-mute)]">
						<span className="inline-flex items-center gap-1.5">
							<IconChat className="size-4 text-[var(--color-brand)]" />
							Active community
						</span>
						<span className="inline-flex items-center gap-1.5">
							<IconClock className="size-4 text-[var(--color-brand)]" />
							Daily conversations
						</span>
						<span className="inline-flex items-center gap-1.5">
							<IconHeart className="size-4 text-[var(--color-brand)]" />
							Real people, real questions
						</span>
					</div>
				</div>
			</section>

			{/* ─── Why now ─── */}
			<section className="border-t border-[var(--color-border)] py-16 sm:py-24">
				<div className="mx-auto max-w-[1180px] px-5 sm:px-8">
					<div className="text-center mb-12 sm:mb-16">
						<p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--color-brand)] mb-3">
							Why now
						</p>
						<h2 className="text-[clamp(28px,3.5vw,40px)] font-extrabold tracking-tight">
							The window is small. The math is simple.
						</h2>
					</div>

					<div className="grid gap-5 sm:grid-cols-3">
						{WHY_NOW.map(({ title, body, Icon }) => (
							<div
								key={title}
								className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] p-6 sm:p-7 hover:border-[rgba(52,211,153,0.4)] transition"
							>
								<div className="grid size-11 place-items-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] mb-5">
									<Icon className="size-6" />
								</div>
								<h3 className="text-lg font-bold tracking-tight mb-2">{title}</h3>
								<p className="text-[14px] text-[var(--color-fg-mute)]">{body}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ─── Who it's for ─── */}
			<section className="border-t border-[var(--color-border)] py-16 sm:py-24 bg-gradient-to-b from-[#0a0d0c] to-[rgba(16,185,129,0.04)]">
				<div className="mx-auto max-w-[1180px] px-5 sm:px-8">
					<div className="text-center mb-12 sm:mb-16">
						<p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--color-brand)] mb-3">
							Who it's for
						</p>
						<h2 className="text-[clamp(28px,3.5vw,40px)] font-extrabold tracking-tight leading-tight">
							Probably you. Read these and see.
						</h2>
					</div>

					<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{WHO_ITS_FOR.map(({ title, body, Icon }) => (
							<div
								key={title}
								className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] p-5 sm:p-6 hover:border-[rgba(52,211,153,0.4)] transition"
							>
								<div className="grid size-10 place-items-center rounded-lg bg-[var(--color-brand-soft)] text-[var(--color-brand)] mb-4">
									<Icon className="size-5" />
								</div>
								<h3 className="text-[15px] font-bold tracking-tight mb-1.5">{title}</h3>
								<p className="text-[13px] text-[var(--color-fg-mute)]">{body}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ─── Trust band ─── */}
			<section className="border-t border-[var(--color-border)] py-14 sm:py-20">
				<div className="mx-auto max-w-[1180px] px-5 sm:px-8">
					<div className="rounded-2xl border border-[var(--color-border-strong)] bg-gradient-to-br from-white/[0.03] to-transparent p-8 sm:p-12">
						<div className="grid gap-8 sm:grid-cols-3 text-center sm:text-left">
							{TRUST.map(({ Icon, big, cap }) => (
								<div key={big}>
									<Icon className="size-7 text-[var(--color-brand)] mx-auto sm:mx-0 mb-3" />
									<div className="text-2xl sm:text-3xl font-extrabold tracking-tight">{big}</div>
									<p className="text-[13px] text-[var(--color-fg-mute)] mt-1">{cap}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* ─── FAQ ─── */}
			<section className="border-t border-[var(--color-border)] py-16 sm:py-24">
				<div className="mx-auto max-w-3xl px-5 sm:px-8">
					<div className="text-center mb-12">
						<p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--color-brand)] mb-3">
							Common questions
						</p>
						<h2 className="text-[clamp(28px,3.5vw,40px)] font-extrabold tracking-tight">
							Before you decide.
						</h2>
					</div>

					<div className="space-y-3">
						{FAQ.map((item, i) => {
							const open = openFaq === i
							return (
								<div
									key={i}
									className="rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] overflow-hidden"
								>
									<button
										type="button"
										onClick={() => setOpenFaq(open ? -1 : i)}
										className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-white/[0.025] transition"
									>
										<span className="text-[15px] sm:text-base font-semibold">{item.q}</span>
										<IconChevronDown className={`size-4 text-[var(--color-fg-mute)] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
									</button>
									{open && (
										<div className="px-5 sm:px-6 pb-5 text-[14px] text-[var(--color-fg-mute)] leading-relaxed">
											{item.a}
										</div>
									)}
								</div>
							)
						})}
					</div>
				</div>
			</section>

			{/* ─── Final CTA ─── */}
			<section className="relative overflow-hidden border-t border-[var(--color-border)] py-16 sm:py-24">
				<div aria-hidden className="cta-glow pointer-events-none absolute inset-0 opacity-50" />
				<div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
					<h2 className="text-[clamp(32px,4.5vw,48px)] font-extrabold tracking-[-0.025em] leading-tight">
						Two ways in.
						<br />
						Pick the one you <span className="text-gradient-brand">actually use</span>.
					</h2>
					<p className="mt-5 text-[15px] sm:text-lg text-[var(--color-fg-mute)] max-w-xl mx-auto">
						Either group works. Same conversations, same people. Pick whichever app
						you already have open.
					</p>
					<div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
						<WhatsAppButton size="lg" />
						<TelegramButton size="lg" />
					</div>
					<p className="mt-6 text-[11px] text-[var(--color-fg-soft)] max-w-md mx-auto">
						By joining, you agree to be respectful, not pitch other things, and
						not screenshot conversations out of context.
					</p>
				</div>
			</section>

			{/* ─── Footer (minimal, anonymous) ─── */}
			<footer className="border-t border-[var(--color-border)] py-8">
				<div className="mx-auto max-w-[1180px] px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
					<div className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-strong)]">
						<span className="size-2.5 rounded-full bg-[#052e1f]" />
					</div>
					<div className="text-[11px] text-[var(--color-fg-soft)]">
						© Independent community · Not investment advice · Past results don't predict future ones
					</div>
				</div>
			</footer>
		</div>
	)
}
