# The reader is not in your session

The full version of the rule `AGENTS.md` keeps short under the same heading, with its worked
examples. Moved out of `AGENTS.md` on 2026-12-18. Read it before writing a doc, a commit
message or a PR body for this repository, or when a reviewer says a text assumes context.
The bulletin runs carry their own version of the naming rule in their tasks.


**Assume the reader has none of the context you have.** This is the most reliable failure
in this repository, it is not specific to prose, and it does not feel like a mistake from
the inside — which is what makes it worth a section.

An agent works one session at a time, fully in the loop, holding every file it just read.
A human operator is switching between several sessions and several projects, and comes back
to this one hours or weeks later. Everything the agent knows without effort — which lawsuit
*Buist* is, why a helper's rewrite was rejected, what the waiver actually does, what the
variable was called two functions ago — the reader has to reconstruct. The agent never
notices the gap, because from inside the session there is no gap.

It shows up the same way in every register:

- **Prose.** The since-retired article `pacing-alone-is-legal` named *Buist* once and then
  used it a dozen times as if the reader had filed it. It said "waiver" repeatedly without ever saying what a
  business review letter is. It mentioned Greg Brockman with no role. Each is the same
  error: a term introduced once and thereafter assumed.
- **Code.** A comment explaining *what* the line does, because the *why* felt obvious while
  writing it. Six weeks later the why is the only part anyone needs.
- **Commit messages.** A subject that makes sense only if you remember the conversation
  that prompted it.
- **Docs.** "Keep committed docs self-contained. A reader has only this repository" under
  **Documentation** in `AGENTS.md` is the same rule; this section is the general case.

The practical tests, in order of how often they catch something:

1. **Name the subject wherever a claim is made.** "its most capable model" hid a wrong date
   for a full review pass; "GPT-6 Astra" would have exposed it immediately, because a named
   thing can be checked against the archive and a pronoun cannot. Vagueness is not only
   unclear, it is **where errors hide**.
2. **First mention carries the gloss.** A person gets their role, a case gets what it is, a
   term of art gets a plain sentence. Once, at first use, then never again.
3. **Re-anchor anything load-bearing.** A term the argument rests on is worth restating
   after a few hundred words. Repetition is cheaper than a reader who has lost the thread.
4. **Ask what a reader would have to already know.** If the answer is "the previous
   session", rewrite it.

This is a rule about the audience, not about length. Glossing a term costs six words;
assuming it costs the reader the paragraph.

