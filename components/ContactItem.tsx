'use client'

import { useState } from 'react'
import { Contact } from '@/types'

interface Props {
  contact: Contact
  onUpdate: (id: string, name: string, phone: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function ContactItem({ contact, onUpdate, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(contact.name)
  const [phone, setPhone] = useState(contact.phone)
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    if (!name.trim() || !phone.trim()) return
    setLoading(true)
    await onUpdate(contact.id, name.trim(), phone.trim())
    setLoading(false)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setName(contact.name)
    setPhone(contact.phone)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 p-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="이름"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="전화번호"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {loading ? '저장 중...' : '저장'}
          </button>
          <button
            onClick={handleCancel}
            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
          >
            취소
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 p-4">
      <div className="flex-1 font-medium text-gray-800">{contact.name}</div>
      <div className="flex-1 text-gray-600">{contact.phone}</div>
      <div className="flex gap-2">
        <button
          onClick={() => setIsEditing(true)}
          className="px-3 py-2 bg-yellow-400 text-white rounded-lg text-sm hover:bg-yellow-500 transition-colors"
        >
          수정
        </button>
        <button
          onClick={() => onDelete(contact.id)}
          className="px-3 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
        >
          삭제
        </button>
      </div>
    </div>
  )
}
