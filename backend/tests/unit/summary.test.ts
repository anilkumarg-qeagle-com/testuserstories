import { expect } from 'chai'
import { buildPrompt } from '../../src/prompt'
import { GenerateRequestSchema } from '../../src/schemas'

describe('SCRUM-14 Summary field', () => {
  it('accepts an optional summary in the generate request', () => {
    const result = GenerateRequestSchema.safeParse({
      storyTitle: 'Checkout',
      summary: 'Users can complete a purchase',
      acceptanceCriteria: 'The order is submitted',
    })

    expect(result.success).to.equal(true)
    if (result.success) {
      expect(result.data.summary).to.equal('Users can complete a purchase')
    }
  })

  it('adds a filled summary to the AI prompt', () => {
    const prompt = buildPrompt({
      storyTitle: 'Checkout',
      summary: 'Users can complete a purchase',
      acceptanceCriteria: 'The order is submitted',
    })

    expect(prompt).to.include('Summary:\nUsers can complete a purchase')
  })

  it('leaves an empty summary out of the AI prompt', () => {
    const prompt = buildPrompt({
      storyTitle: 'Checkout',
      summary: '',
      acceptanceCriteria: 'The order is submitted',
    })

    expect(prompt).not.to.include('Summary:')
  })
})
