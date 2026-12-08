import Link from "next/link";
import CartonBox from "./CartonBox";
import { cartons, INK } from "./content";
import { DotsDemo, PaperDemo, RegisterDemo, RepeatDemo } from "./LessonTry";

// How Fizzerama! is made, as a lesson in its own print. It opens on the question the piece
// started from, then one step per thing taken from Pop Art: what I noticed in Pop Art, the rule
// it became on screen, and something to try right here. Every step is laid out the way its lesson
// works (a print sheet, a contact sheet, a comic strip, a shop display, an ink shelf). It ends on
// where each rule lives in the finished shop.
// Voice: first person, Ayush to the visitor. Plain words; no tech names.

function Parts({ pop, screen, tryIt, tryTouch }: { pop: string; screen: string; tryIt: string; tryTouch?: string }) {
  return (
    <>
      <div className="ln-part ln-part-pop">
        <h3>In Pop Art</h3>
        <p>{pop}</p>
      </div>
      <div className="ln-part ln-part-screen">
        <h3>On screen</h3>
        <p>{screen}</p>
      </div>
      <div className="ln-part ln-part-try">
        <h3>Try it</h3>
        <p className={tryTouch ? "ln-try-pointer" : undefined}>{tryIt}</p>
        {tryTouch && <p className="ln-try-touch">{tryTouch}</p>}
      </div>
    </>
  );
}

function StepHead({ id, n, title, ink }: { id: string; n: number; title: string; ink: string }) {
  return (
    <header className="ln-head">
      <span className="ln-num" style={{ ["--n" as string]: ink }} aria-hidden>
        {n}
      </span>
      <h2 id={id} className="pp-print ln-title" data-pull data-text={title} style={{ ["--ghost" as string]: ink }}>
        <span className="sr-only">Step {n}: </span>
        <span className="pp-print-ink">{title}</span>
      </h2>
    </header>
  );
}

const variety = cartons[0];

const BECAME = [
  { rule: "Colour, then black, a little off", where: "Every heading", href: "/lab/fizzerama#packs" },
  { rule: "One can, printed 48 times", where: "The top of the shop", href: "/lab/fizzerama" },
  { rule: "Dots in pictures, words in boxes", where: "The comic ads", href: "/lab/fizzerama#ads" },
  { rule: "The product as the star", where: "The variety packs", href: "/lab/fizzerama#packs" },
  { rule: "Paper and nine inks", where: "Every page", href: "/lab/fizzerama#flavours" },
];

export default function Lesson() {
  return (
    <>
      {/* ——— The question ——— */}
      <section className="ln-q" aria-labelledby="ln-q-h">
        <p className="ln-kicker">How Fizzerama! is made</p>
        <div className="ln-q-panel">
          <h1 id="ln-q-h" className="ln-q-balloon">
            Can Pop Art&apos;s loud look make a page that&apos;s easy to look at?
          </h1>
        </div>
        <ol className="ln-story">
          <li className="ln-story-box">
            I was reading about art history and came across Pop Art: soup cans, comic strips, colours turned all the way up.
          </li>
          <li className="ln-story-box">
            I loved it. But it&apos;s so loud that a whole page of it would wear you out. So I set myself a question: could I use
            Pop Art&apos;s language and still make something calm enough to use?
          </li>
          <li className="ln-story-box">
            To test it I needed something to sell, so I made up a soda: Fizzerama!. Here are the five things I took from Pop
            Art, and how I kept each one from shouting.
          </li>
        </ol>
      </section>

      <div className="ln-steps" aria-label="Five steps">
        {/* ——— 1. A print sheet ——— */}
        <section className="ln-step ln-s1" aria-labelledby="ln-s1">
          <StepHead id="ln-s1" n={1} title="Flat colour first, black lines second" ink={INK.red} />
          <div className="ln-s1-body">
            <div className="ln-s1-text">
              <Parts
                pop="Warhol made many of his pictures as silkscreen prints. One screen lays down flat colour, then a second lays the black lines on top. The two never line up exactly, so the black lands a little off."
                screen="Every big heading here is printed the same way: colour first, then black on top, nudged 4 pixels right and 3 down. It's always the same small slip, so it reads as a style, not a mistake."
                tryIt="Drag the slider to move the black screen. A little off looks printed. A lot off just looks broken."
              />
            </div>
            <RegisterDemo />
          </div>
        </section>

        {/* ——— 2. A contact sheet ——— */}
        <section className="ln-step ln-s2" aria-labelledby="ln-s2">
          <StepHead id="ln-s2" n={2} title="One picture, printed again and again" ink={INK.blue} />
          <RepeatDemo />
          <div className="ln-s2-text">
            <Parts
              pop="Warhol repeated one picture over and over, changing only the colours: rows of soup cans, rows of the same face. Repeat a picture enough times and it turns into a pattern."
              screen="The top of the shop is one can printed 48 times. As a pattern it sits back like wallpaper, so the cream card with the name and the buttons is easy to find. Loud at the back, calm in front."
              tryIt="Print more copies, from 1 to 48, and watch the can stop being the subject and turn into a background."
            />
          </div>
        </section>

        {/* ——— 3. A comic strip: the step's own words sit in caption boxes ——— */}
        <section className="ln-step ln-s3" aria-labelledby="ln-s3">
          <StepHead id="ln-s3" n={3} title="Dots in the pictures, never under the words" ink={INK.pink} />
          <div className="ln-s3-strip">
            <div className="ln-s3-panel ln-s3-a">
              <Parts
                pop="Lichtenstein painted comic panels by hand, copying the tiny dots cheap printing used for shading. Up close they're just dots. From a step back they turn into a colour."
                screen="So the dots only fill pictures: the comic ads and their panels. Words never sit on the dots. They go in a plain box or on paper, where you can always read them."
                tryIt="Point at a panel to see its dots up close, or press Look closer. Then compare: the same words, on the dots and in a box."
                tryTouch="Tap Look closer to see the dots up close. Then compare: the same words, on the dots and in a box."
              />
            </div>
            <div className="ln-s3-panel ln-s3-b">
              <DotsDemo />
            </div>
          </div>
        </section>

        {/* ——— 4. A shop display ——— */}
        <section className="ln-step ln-s4" aria-labelledby="ln-s4">
          <StepHead id="ln-s4" n={4} title="The product is the star" ink={INK.orange} />
          <div className="ln-s4-display">
            <div className="ln-s4-talkers">
              <Parts
                pop="Pop artists painted what you'd find in a shop: soup, soda, boxes of cleaning pads. Warhol even made copies of supermarket boxes and stacked them up in a gallery."
                screen="So the shop's star is a carton, not a photo of one. It's a box you can turn round, and its back is real text, worked out from the cans inside: flavours, ingredients, calories and price."
                tryIt="Point at the carton to turn it round and read the back, or drag it sideways."
                tryTouch="Tap Turn me! to turn the carton round and read the back, or swipe it sideways."
              />
            </div>
            <div className="ln-s4-stage">
              <div className="ln-s4-box">
                <CartonBox
                  name={variety.name}
                  strap={variety.strap}
                  inks={variety.inks}
                  cans={variety.cans}
                  label={`${variety.name} carton. Turn it to read the back of the pack.`}
                />
              </div>
              <span className="ln-s4-shelf" aria-hidden />
              <span className="ln-s4-tag" aria-hidden>
                Variety Six · $5.74
              </span>
            </div>
          </div>
        </section>

        {/* ——— 5. An ink shelf ——— */}
        <section className="ln-step ln-s5" aria-labelledby="ln-s5">
          <StepHead id="ln-s5" n={5} title="Paper, not white, and only nine inks" ink={INK.purple} />
          <div className="ln-s5-body">
            <PaperDemo />
            <div className="ln-s5-text">
              <Parts
                pop="Pop prints are on paper, and every colour needs its own screen, so a print uses only a handful of inks. However bright they are, the paper around them gives your eye somewhere to rest."
                screen="So the page is warm paper, not screen white, and every colour comes from one set of nine inks, like a print shop's shelf of tins. Anything long to read sits on plain paper or plain black, never on a pattern."
                tryIt="Switch the page to screen white and back. See which one is easier to look at for a while."
              />
            </div>
          </div>
          <ul className="ln-tins" aria-label="The nine inks">
            {(
              [
                ["Red", INK.red],
                ["Yellow", INK.yellow],
                ["Blue", INK.blue],
                ["Cyan", INK.cyan],
                ["Pink", INK.pink],
                ["Turquoise", INK.turquoise],
                ["Orange", INK.orange],
                ["Lime", INK.lime],
                ["Purple", INK.purple],
              ] as const
            ).map(([name, c]) => (
              <li key={name} className="ln-tin" style={{ ["--c" as string]: c }}>
                <span className="ln-tin-can" aria-hidden />
                <span className="ln-tin-name">{name}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ——— What it became ——— */}
      <section className="pp-checkout ln-end" aria-labelledby="ln-end-h">
        <div className="ln-end-in">
          <div className="ln-end-text">
            <h2 id="ln-end-h" className="pp-print pp-h2" data-pull data-text="What it became." style={{ ["--ghost" as string]: INK.yellow }}>
              <span className="pp-print-ink">What it became.</span>
            </h2>
            <p>
              All five rules ended up in one shop, for a soda that doesn&apos;t exist. It&apos;s laid out like a real drinks
              brand&apos;s site, with packs, a cart and a store finder, and it&apos;s still easy on the eyes. Here&apos;s where
              each rule lives.
            </p>
          </div>
          <div className="pp-receipt-wrap">
            <div className="pp-receipt">
              <p className="pp-receipt-head">
                <span>Fizzerama! print shop</span>
                <span>Five rules</span>
              </p>
              <h3 className="pp-receipt-title">Where to look.</h3>
              <ul className="pp-receipt-rows">
                {BECAME.map((b) => (
                  <li key={b.rule}>
                    <span className="pp-receipt-item">{b.rule}</span>
                    <span className="pp-receipt-dots" aria-hidden />
                    <Link className="pp-receipt-val" href={b.href}>
                      {b.where}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="pp-receipt-total">
                <span>Total</span>
                <span>One soda that doesn&apos;t exist</span>
              </p>
              <span className="pp-receipt-bars" aria-hidden />
            </div>
          </div>
          <div className="pp-buy">
            <Link href="/lab/fizzerama" className="pp-squash">
              <span className="pp-squash-ink">Visit the shop</span>
            </Link>
            <p className="pp-buy-note">Nothing is for sale. Esc takes you back to the portfolio.</p>
          </div>
        </div>
      </section>
    </>
  );
}
