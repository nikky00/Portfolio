import { Button } from '@/components/ui/button'
import React from 'react'
import { Link } from 'react-router-dom'

const Intro = () => {
  return ( 
  <>
       <section className="min-h-dvh bg-background text-foreground">
      {/* header / brand */}
      <header className="px-6 pt-8">
        <div className="mx-auto max-w-3xl">
          <span className="text-2xl font-semibold tracking-tight">
          Adenike<sup className="ml-0.5 text-sm">®</sup>
          </span>
        </div>
      </header>

      {/* body */}
      <main className="px-6">
        <div className="mx-auto max-w-3xl py-10 space-y-4 leading-7">
          <p className="text-lg">Thank you for your interest in Adenike's Portfolio.</p>
          <p className="text-muted-foreground">
            In this demo, all components, text styles, and colors were removed.
          </p>
          <p className="text-muted-foreground">
            We included the first landing page for free.
          </p>

          <p className="pt-4 font-medium">Preview Project Showcase.</p>

          <Button asChild className="rounded-full h-10 px-6">
            <Link to="/app">Preview</Link>
          </Button>
        </div>
      </main>
    </section>

    </>
  )
}

export default Intro