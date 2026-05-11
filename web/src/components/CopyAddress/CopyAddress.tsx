import { useState } from 'react'

import { Check, Copy } from 'lucide-react'

interface CopyAddressProps {
  address: string
  label?: string
}

export const CopyAddress = ({
  address,
  label = 'Contract Address:',
}: CopyAddressProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <code className="break-all font-mono text-sm text-amber-800">
          {address}
        </code>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-sm text-amber-700 hover:bg-amber-200"
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
