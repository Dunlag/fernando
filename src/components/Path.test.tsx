import { render } from '@testing-library/react'
import { expect, it } from 'vitest'
import { DATA } from '../data/index'
import Path from './Path'

it('keeps work and learning in separate lists', () => {
  const { container } = render(<Path />)
  const lists = container.querySelectorAll('.path__list')

  expect(lists).toHaveLength(2)
  expect(lists[0].querySelectorAll('li')).toHaveLength(DATA.es.path.work.items.length)
  expect(lists[1].querySelectorAll('li')).toHaveLength(DATA.es.path.learning.items.length)
})
