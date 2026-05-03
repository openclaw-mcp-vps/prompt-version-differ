export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For AI &amp; Prompt Engineers
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Git-style diffs for your{' '}
          <span className="text-[#58a6ff]">AI prompts</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Track every prompt iteration, compare versions side-by-side, and see exactly how output changes when you tweak your prompts.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start for $9/mo
        </a>
        {/* Fake diff preview */}
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left text-sm overflow-hidden">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-2 text-[#8b949e]">prompt_v2.diff</span>
          </div>
          <div className="space-y-1">
            <div className="bg-[#1c2128] text-[#8b949e] px-3 py-1 rounded">@@ -1,4 +1,5 @@</div>
            <div className="bg-[#3d1f1f] text-[#ffa198] px-3 py-1 rounded">- You are a helpful assistant. Answer briefly.</div>
            <div className="bg-[#1a2e1a] text-[#7ee787] px-3 py-1 rounded">+ You are an expert assistant. Answer concisely with examples.</div>
            <div className="text-[#8b949e] px-3 py-1">  Respond in the user&apos;s language.</div>
            <div className="bg-[#1a2e1a] text-[#7ee787] px-3 py-1 rounded">+ Always cite sources when available.</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-bold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited prompt projects',
              'Full version history',
              'Side-by-side diff viewer',
              'Output comparison tracking',
              'Syntax highlighting',
              'Export diffs as markdown'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-bold text-white mb-2">How does prompt versioning work?</h3>
            <p className="text-[#8b949e] text-sm">Each time you save a prompt, a new version is created. We compute a character-level diff between versions so you can see exactly what changed — just like git for code.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-bold text-white mb-2">Can I compare AI outputs between versions?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can store the AI output alongside each prompt version and view a side-by-side diff of how the output changed when you modified the prompt.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-bold text-white mb-2">Which AI models are supported?</h3>
            <p className="text-[#8b949e] text-sm">Prompt Version Differ is model-agnostic. Paste in outputs from GPT-4, Claude, Gemini, Llama, or any other model — we just diff the text.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Prompt Version Differ
      </footer>
    </main>
  )
}
