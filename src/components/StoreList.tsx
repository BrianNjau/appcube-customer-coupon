import * as React from 'react'
import { StoreListItem } from './StoreListItem'
import { StoreListProps } from '@/types/couponCenter'

export const StoreList: React.FC<StoreListProps> = ({ stores, onStoreClick }) => {
  const getAlphabetIndex = (storeName: string): string => {
    // Get the first letter of the store name and convert to uppercase
    const firstLetter = storeName.charAt(0).toUpperCase()

    // Check if it's a valid letter (A-Z)
    if (firstLetter >= 'A' && firstLetter <= 'Z') {
      return firstLetter
    }

    // If the first character is not a letter, return '#'
    return '#'
  }

  return (
    <div className="px-4 pb-24">
      {stores.map((store, index) => (
        <StoreListItem key={store.id} store={store} alphabetIndex={getAlphabetIndex(store.name)} onClick={onStoreClick} />
      ))}
    </div>
  )
}
