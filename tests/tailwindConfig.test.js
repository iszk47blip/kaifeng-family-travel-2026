import { describe, expect, it } from 'vitest'
import tailwindConfig from '../tailwind.config.js'

describe('Tailwind opacity tokens', () => {
  it('generates the 8% and 12% opacity modifiers used by the app', () => {
    expect(tailwindConfig.theme.extend.opacity).toMatchObject({
      8: '0.08',
      12: '0.12',
    })
  })
})
