import { Injectable, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Central access to GSAP + the user's reduced-motion preference.
 * Every animated component checks `reduced()` and renders its final state
 * immediately when the visitor prefers less motion.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly query = window.matchMedia('(prefers-reduced-motion: reduce)');
  readonly reduced = signal(this.query.matches);

  readonly gsap = gsap;
  readonly ScrollTrigger = ScrollTrigger;

  constructor() {
    this.query.addEventListener('change', (e) => this.reduced.set(e.matches));
  }

  refresh(): void {
    ScrollTrigger.refresh();
  }
}

/** Splits a string into per-character spans (English) — never used on Arabic. */
export function splitChars(text: string): string[] {
  return Array.from(text);
}

/** Splits a string into words (safe for Arabic — keeps letter shaping intact). */
export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}
