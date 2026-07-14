import { ActionRowBuilder } from 'discord.js'

import { UiClient } from '../src'

describe.concurrent('Action Rows Test Suite', () => {
  let client: UiClient

  beforeAll(() => {
    client = new UiClient()
  })

  it('Creates a basic action row', () => {
    const row = client.actionRows.singleComponent(client.buttons.primary('test', 'My Test Button'))

    expect(row).toBeInstanceOf(ActionRowBuilder)
    expect(row.components.length).toBe(1)
  })

  it('Allows predefined action rows', () => {
    const row = client.actionRows.predefined.yesNo('cool', 'beans')
    const row2 = client.actionRows.predefined.confirmCancel('yes', 'nope, I hate you')

    expect(row).toBeInstanceOf(ActionRowBuilder)
    expect(row.components.length).toBe(2)

    expect(row2).toBeInstanceOf(ActionRowBuilder)
    expect(row2.components.length).toBe(2)
  })
})
