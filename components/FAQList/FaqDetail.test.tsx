import { fireEvent, render, screen } from 'test/test-util'
import { FaqDetail } from './FaqDetail'

describe('<FaqDetail />', () => {
  test('renders and toggles a plain answer', () => {
    const { container } = render(<FaqDetail faq={{ Question: 'Question?', Answer: 'Answer' }} />)
    const details = container.querySelector('details')
    const summary = screen.getByText('Question?').closest('summary')

    expect(details).not.toHaveAttribute('open')
    expect(screen.getByText('Answer').tagName).toBe('P')

    fireEvent.click(summary)
    expect(details).toHaveAttribute('open')

    fireEvent.click(summary)
    expect(details).not.toHaveAttribute('open')
  })

  test('renders a rich answer without adding a paragraph wrapper', () => {
    const { container } = render(
      <FaqDetail faq={{ Question: 'Question?', AnswerWithoutParagraph: <div><p>First</p><p>Second</p></div> }} />,
    )

    const paragraphs = container.querySelectorAll('details > div > div > p')
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0]).toHaveTextContent('First')
    expect(paragraphs[1]).toHaveTextContent('Second')
  })
})
