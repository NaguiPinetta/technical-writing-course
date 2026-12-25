<script>
	// A browser check: the learner types a command, patterns, a message or a file; a validator from
	// $lib/check/text.js says what is right and what is not.
	import { VALIDATORS } from '$lib/check/text.js';
	let { card, onresult } = $props();
	// labelled answers start with their lines in place, so nobody retypes a label
	const lines = (card.args?.fields || card.args?.parts || []).map((f) => f.label + ': ');
	let value = $state(card.start || lines.join('\n'));
	const first = value;
	let model = $state(false); // the model answer is open
	const ask = lines.length ? card.prompt.replace(/\s*One line each: (?:"[^"]*: \.\.\."[,.]?\s*)+$/, '') : card.prompt;
	let res = $state(null);
	const id = 'chk-' + card.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
	const multi = true;
	function check() {
		const v = VALIDATORS[card.validator];
		res = v ? v(value, card.args || {}) : { ok: false, messages: [{ level: 'error', text: 'Unknown check.' }] };
		onresult?.(res.ok ? 1 : 0, 1);
	}
	const key = (e) => { if (e.key === 'Enter' && (!multi || e.metaKey || e.ctrlKey)) { e.preventDefault(); check(); } };
</script>

<h2>{card.title.replace(/^Check: /, '').replace(/^./, (c) => c.toUpperCase())}</h2>
<p class="ask">{ask}</p>
{#if card.source}<details class="src"><summary>What you work from</summary><pre class="mono">{card.source}</pre></details>{/if}
<div class="grow box">
	<label class="mut lbl" for={id}>{lines.length ? 'Complete each line' : card.start ? 'Edit the text' : 'Your answer'}</label>
	{#if multi}
		<textarea {id} class="mono" bind:value placeholder={card.placeholder || ''} onkeydown={key} spellcheck="false" rows={Math.max(6, Math.min(22, first.split('\n').length + 3))}></textarea>
	{:else}
		<input {id} class="mono" bind:value placeholder={card.placeholder || ''} onkeydown={key} spellcheck="false" autocomplete="off" autocapitalize="off" />
	{/if}
	{#if res}
		<ul class="msgs" aria-live="polite">
			{#each res.messages as m}<li class={m.level}><span class="mono">{m.level === 'ok' ? '✓' : m.level === 'warn' ? '!' : '✗'}</span>{m.text}</li>{/each}
		</ul>
	{/if}
	{#if res && card.sample}
		<details class="src" bind:open={model}><summary>One possible answer</summary><pre class="mono">{card.sample}</pre></details>
	{/if}
	{#if card.start && value !== first}<button class="link" onclick={() => { value = first; res = null; }}>Start again with the first text</button>{/if}
</div>
<div class="ctl"><span class="mono">{res ? (res.ok ? 'Passes' : 'Not yet') : multi ? 'Ctrl or ⌘ + Enter to check' : 'Enter to check'}</span><button class="btn solid" onclick={check}>Check</button></div>

<style>
	.link{justify-self:start;background:none;border:0;padding:0;min-height:44px;color:var(--ink);text-decoration:underline;font:15px var(--mono);cursor:pointer}
	.src{border:1px solid var(--line);padding:0 14px;margin-bottom:12px;font-size:15px}
	.src summary{cursor:pointer;min-height:44px;display:flex;align-items:center}
	.src pre{overflow:auto;font-size:13px;margin:0 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}
	.ask{white-space:pre-line;margin:0 0 12px}
	.box{display:grid;gap:8px;align-content:start}
	input,textarea{width:100%;font:16px/1.5 var(--mono);padding:10px 12px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
	.msgs{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:6px}
	.msgs li{display:grid;grid-template-columns:22px 1fr;padding:8px 10px;border:1px solid var(--line);font-size:15px}
	.msgs li.ok{border-color:var(--ok);background:var(--okbg)}
	.msgs li.error{border-color:var(--bad);background:var(--badbg)}
	.msgs li.warn{background:var(--soft)}
	.ctl{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}
</style>
