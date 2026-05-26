'use client'

import { useCallback, useEffect, useState } from 'react'
import ContactForm from '@/components/ContactForm'
import ContactItem from '@/components/ContactItem'
import { Contact } from '@/types'

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  const fetchContacts = useCallback(async () => {
    try {
      const res = await fetch('/api/contacts')
      const data = await res.json()
      setContacts(data)
    } catch {
      alert('연락처를 불러오는 데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchContacts()
  }, [fetchContacts])

  const handleAdd = async (name: string, phone: string) => {
    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    })
    if (res.ok) {
      await fetchContacts()
    } else {
      const { error } = await res.json()
      alert(error ?? '추가에 실패했습니다.')
    }
  }

  const handleUpdate = async (id: string, name: string, phone: string) => {
    const res = await fetch(`/api/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    })
    if (res.ok) {
      await fetchContacts()
    } else {
      const { error } = await res.json()
      alert(error ?? '수정에 실패했습니다.')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return
    const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setContacts((prev) => prev.filter((c) => c.id !== id))
    } else {
      alert('삭제에 실패했습니다.')
    }
  }

  return (
    <main className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Sad Phonebook</h1>
          <p className="text-gray-500 mt-1 text-sm">전화번호 관리 시스템</p>
        </div>

        <ContactForm onAdd={handleAdd} />

        <div className="mt-6">
          {loading ? (
            <p className="text-center text-gray-400 py-12">불러오는 중...</p>
          ) : contacts.length === 0 ? (
            <p className="text-center text-gray-400 py-12">등록된 연락처가 없습니다.</p>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
              {contacts.map((contact) => (
                <ContactItem
                  key={contact.id}
                  contact={contact}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
