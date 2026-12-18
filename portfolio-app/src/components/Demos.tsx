/** Little looping demos on the After hours page. Pure CSS animation (see site.css); reduced-motion shows them still. */

export function ChatDemo() {
  return (
    <div className="demo" aria-label="Whisper Room demo: four messages appear, then the room is deleted and they all disappear">
      <div className="demo__bar">
        <i />
        <i />
        <i />
        <span>room k3x9q2</span>
      </div>
      <div className="chat">
        <div className="bub bub--them">you up? sending the plan</div>
        <div className="bub bub--me">yep, go</div>
        <div className="bub bub--them">launch moves to friday</div>
        <div className="bub bub--me">got it. deleting the room</div>
        <div className="chat__gone">room deleted — for everyone</div>
      </div>
      <div className="demo__cap">messages pass through · nothing is kept</div>
    </div>
  );
}

export function TerminalDemo() {
  return (
    <div className="demo" aria-label="Agent demo: the agent reads a file, runs the tests, writes a fix and runs the tests again">
      <div className="demo__bar">
        <i />
        <i />
        <i />
        <span>~/project</span>
      </div>
      <div className="term">
        <div className="term__l">
          <span className="t-dim">$</span> claude -p "make the failing test pass"
        </div>
        <div className="term__l">
          <span className="t-acc">→ Read</span>  src/cart.ts
        </div>
        <div className="term__l">
          <span className="t-acc">→ Bash</span>  npm test <span className="t-dim">— 1 failing</span>
        </div>
        <div className="term__l">
          <span className="t-acc">→ Write</span> src/cart.ts
        </div>
        <div className="term__l">
          <span className="t-acc">→ Bash</span>  npm test <span className="t-dim">— all passing</span>
        </div>
        <div className="term__l">
          <span className="t-ok">✓ done.</span> Fixed the rounding in cart totals.
        </div>
      </div>
      <div className="demo__cap">the agent loop: ask the model, run its tool, repeat</div>
    </div>
  );
}
