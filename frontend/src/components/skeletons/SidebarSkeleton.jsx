import React from 'react'
import { User } from 'lucide-react'

// Generate 8 skeleton contacts
const skeletonContacts = Array(8).fill(null)

export const SidebarSkeleton = () => {
  return (
    <aside className='h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200 ease-in-out'>
      {/* Header */}
      <div className='border-b border-base-300 w-full p-4'>
        <div className='flex items-center gap-2'>
          <User className='w-6 h-6 text-base-content/70' />
          <span className='font-medium hidden lg:block text-base-content/80'>Contacts</span>
        </div>
      </div>

      {/* Skeleton Contacts */}
      <div className='overflow-y-auto w-full py-3 space-y-2'>
        {skeletonContacts.map((_, idx) => (
          <div key={idx} className='w-full px-3 py-2 flex items-center gap-3 hover:bg-base-200/50 transition-colors'>
            {/* Avatar skeleton */}
            <div className='relative mx-auto lg:mx-0'>
              <div className='skeleton rounded-full w-12 h-12'></div>
            </div>
            
            {/* User info skeleton - only visible on larger screens */}
            <div className='hidden lg:block text-left min-w-0 flex-1 space-y-2'>
              <div className='skeleton h-4 w-32 rounded'></div>
              <div className='skeleton h-3 w-24 rounded'></div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}