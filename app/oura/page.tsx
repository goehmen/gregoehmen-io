import type { JSX } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

export const metadata: Metadata = {
  title: 'Oura Work Sample',
  description:
    'How I built a personal, single-user AI coach that turns Garmin, Apple Health, and weekly check-in data into a push-hold-or-back-off training decision.',
  openGraph: {
    title: 'Greg Oehmen — Oura Work Sample',
    description:
      'How I built a personal, single-user AI coach that turns Garmin, Apple Health, and weekly check-in data into a push-hold-or-back-off training decision.',
    images: [{ url: 'https://gregoehmen.io/og-image.png' }],
  },
}

const h2Class = 'text-2xl font-semibold text-foreground mt-10 mb-3'
const pClass = 'text-foreground-secondary leading-relaxed mb-4'
const linkClass = 'text-accent-teal underline hover:opacity-80'

export default function Oura(): JSX.Element {
  return (
    <>
      <Header />
      <main className="bg-background min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
            Oura Work Sample
          </h1>
          <article className="max-w-3xl">
            <p className={pClass}>
              <strong className="font-semibold text-foreground">
                Should I push, hold, or back off this week?
              </strong>{' '}
              For years, I set and tracked my mileage goals in Excel. I built{' '}
              <a
                href="https://runnersrun.app"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                RunnersRun
              </a>{' '}
              to make that easier and give runners better feedback on whether
              they{'’'}re on pace. When I started a training block for a 50K,
              I wanted to answer a different question:{' '}
              <strong className="font-semibold text-foreground">
                Given how I{'’'}ve been sleeping, recovering, and training,
                what should I do next to prepare for the race?
              </strong>
            </p>

            <figure className="my-8">
              <Image
                src="/oura-pace-dashboard.png"
                alt="RunnersRun dashboard showing 248.8 miles logged across 53 runs, 31.9 miles behind pace, and 63.3 miles remaining, with a cumulative mileage pace-line graph from May through December"
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto rounded-lg"
              />
              <figcaption className="text-center text-foreground-secondary text-sm mt-2 italic">
                My RunnersRun dashboard shows 248.8 miles logged across 53 runs
                toward a 312-mile goal. The chart compares my actual mileage with
                the pace I{'’'}d need to hit the goal and projects where
                I{'’'}ll finish at my current pace.
              </figcaption>
            </figure>

            <h2 className={h2Class}>What I built</h2>
            <p className={pClass}>
              I built a personal AI coach that brings together Garmin training
              and recovery data, smart-scale readings, and my own check-ins. I
              use it to look beyond miles logged and understand how my
              training is changing: whether load is ramping up, how sleep and
              heart rate variability are trending, and what performance
              markers such as VO₂ max and lactate threshold can tell me over
              time. The goal is to bring that information together into a
              decision I can act on: push, hold, or back off.
            </p>

            <h2 className={h2Class}>How it works</h2>
            <p className={pClass}>
              I evaluated an open-source Garmin MCP server and deployed it on
              Cloudflare as a read-only connector. It makes Garmin Personal
              API data available to Claude on web, desktop, and iPhone,
              including detailed activity records, training load, sleep, and
              heart rate variability. I chose a hosted deployment so the
              check-in works without a computer running at home. Garmin
              {'’'}s Training Readiness score isn{'’'}t available through
              the connector, so I use the available recovery signals alongside
              my own check-in. A dedicated tool for tracking VO₂ max and other
              fitness markers over time is on the roadmap.
            </p>
            <p className={pClass}>
              Weight and body composition readings from my bioimpedance scale
              take a separate path through Apple Health on my iPhone. I use
              one source of truth per metric and add context through my
              check-ins. That setup exposed a gap worth testing in the next
              version: sometimes I have to open the scale{'’'}s companion app
              before a new reading reaches Apple Health.
            </p>
            <p className={pClass}>
              Before relying on the connector, I reviewed its code and
              dependencies and ran seven acceptance tests across web and
              iPhone. I also mapped which signals were available across the
              three generations of Garmin watches I{'’'}ve owned. That lets me
              compare mileage and climbing over a longer period while limiting
              HRV comparisons to the watch that actually recorded it.
            </p>

            <h2 className={h2Class}>
              What my coach got right, and where it went too far
            </h2>
            <p className={pClass}>
              In one weekly check-in, the coach recognized a pattern from my training
              history. I{'’'}d stopped running, missed two weigh-ins, and started
              going to bed later. My heart rate variability stayed in its usual range,
              so the coach concluded that nothing was physically wrong and suggested
              two easy runs. Then it asked what had happened. I{'’'}d strained my
              back and deliberately backed off.
            </p>
            <p className={pClass}>
              The coach had enough information to notice a change. It needed one more
              piece of context to make a sound recommendation. That changed what
              I{'’'}d build next. When several habits change at once and the
              cause is unclear, ask one focused question before suggesting what to do.
            </p>

            <h2 className={h2Class}>What I chose to test first</h2>
            <p className={pClass}>
              I evaluated and adopted a read-only Garmin connector and mapped which
              signals I could compare across three generations of watches. That let me
              try the coaching workflow with real data before investing in a custom
              interface. I deferred the dashboard until I could test the underlying
              analysis tools and spend a few weeks using a mockup.
            </p>

            <h2 className={h2Class}>What I{'’'}ll test next</h2>
            <p className={pClass}>
              I{'’'}m an Eight Sleep subscriber and review its sleep metrics
              every day in a separate app. My coach already combines Garmin
              training and recovery data, Weight Gurus scale readings via
              Apple Health, and my own check-ins. Before building the iPhone
              app, I{'’'}m evaluating open-source Eight Sleep MCP servers so I
              can bring that sleep data into the same review.
            </p>
            <p className={pClass}>
              I{'’'}ll compare the Eight Sleep and Garmin readings over several
              weekly check-ins to see where they agree, where they differ, and
              whether having both changes what I{'’'}ll do about training or
              recovery. That{'’'}s how I{'’'}ll decide whether the extra
              integration is worth keeping.
            </p>
            <p className={pClass}>
              After that, I{'’'}ll prototype a native iPhone app to see whether
              fewer manual steps for weigh-ins and better-timed notifications
              make the coach easier to use. I{'’'}ll start by checking whether
              the scale can reliably send readings to Apple Health without my
              opening its companion app.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
