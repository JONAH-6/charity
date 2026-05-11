import { render } from '@redwoodjs/testing/web'

import DonatePage from './DonatePage'

//   Improve this test with help from the Redwood Testing Doc:
//   https://redwoodjs.com/docs/testing#testing-pages-layouts

describe('DonatePage', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<DonatePage />)
    }).not.toThrow()
  })
})
