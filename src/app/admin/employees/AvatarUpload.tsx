'use client'

import Image from 'next/image'

interface AvatarUploadProps {
  preview: string | null
  name: string
  onChange: (base64: string) => void
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')
}

export function AvatarUpload({ preview, name, onChange }: AvatarUploadProps) {
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files![0]
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result as string)
    reader.readAsDataURL(file)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center text-gray-600 font-semibold text-xl">
        {preview ? (
          <Image src={preview} alt="Avatar preview" fill className="object-cover" unoptimized />
        ) : (
          <span aria-label="Avatar initials">{getInitials(name)}</span>
        )}
      </div>
      <label
        htmlFor="avatar-file-input"
        className="inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-input bg-background px-2.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted hover:text-foreground"
      >
        {preview ? 'Change Photo' : 'Upload Photo'}
      </label>
      <input
        id="avatar-file-input"
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label="Upload avatar"
        onChange={handleFileChange}
      />
    </div>
  )
}
