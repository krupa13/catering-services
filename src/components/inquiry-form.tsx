"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input required name="name" placeholder="Your name" />
        <Input required name="phone" placeholder="Phone number" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Select required name="eventType">
          <SelectTrigger className="h-11 w-full bg-white">
            <SelectValue placeholder="Event type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="wedding">Wedding</SelectItem>
            <SelectItem value="corporate">Corporate event</SelectItem>
            <SelectItem value="family">Family celebration</SelectItem>
            <SelectItem value="outdoor">Outdoor catering</SelectItem>
          </SelectContent>
        </Select>
        <Input required name="date" type="date" />
      </div>
      <Input required name="guests" type="number" min="10" placeholder="Guest count" />
      <Textarea
        name="message"
        placeholder="Tell us about the menu, venue, or service style you have in mind."
        className="min-h-28 bg-white"
      />
      <Button type="submit" className="h-11 w-full sm:w-fit">
        Send Inquiry
      </Button>
      {submitted ? (
        <p className="rounded-lg border border-accent/25 bg-accent/10 px-4 py-3 text-sm font-medium text-accent">
          Thanks. Your inquiry is ready for the next step.
        </p>
      ) : null}
    </form>
  )
}
