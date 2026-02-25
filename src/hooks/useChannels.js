import { useState } from 'react'
import { MOCK_CHANNELS, MOCK_DMS } from '../lib/mockData'

export function useChannels() {
  const [channels]        = useState(MOCK_CHANNELS)
  const [dms]             = useState(MOCK_DMS)
  const [activeChannel, setActiveChannel] = useState(MOCK_CHANNELS[0])
  const [isDM, setIsDM]   = useState(false)
  const [starred, setStarred] = useState(['ch_001'])

  const selectChannel = (channel, dm = false) => {
    setActiveChannel(channel)
    setIsDM(dm)
  }

  const toggleStar = (channelId) => {
    setStarred(prev =>
      prev.includes(channelId) ? prev.filter(c => c !== channelId) : [...prev, channelId]
    )
  }

  const isStarred = (channelId) => starred.includes(channelId)

  return { channels, dms, activeChannel, isDM, starred, selectChannel, toggleStar, isStarred }
}
