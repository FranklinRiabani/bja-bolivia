'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useRef } from 'react'

interface FilterField {
  name: string
  placeholder: string
  type?: string
}

export function TableSearchForm({ fields }: { fields: FilterField[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const params = new URLSearchParams()
    params.set('page', '1')
    for (const f of fields) {
      const val = (fd.get(f.name) as string) ?? ''
      if (val) params.set(f.name, val)
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  function handleReset() {
    formRef.current?.reset()
    router.push(pathname)
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-wrap gap-2 items-end">
      {fields.map((f) => (
        <Input
          key={f.name}
          name={f.name}
          type={f.type ?? 'text'}
          placeholder={f.placeholder}
          defaultValue={searchParams.get(f.name) ?? ''}
          className="w-56"
        />
      ))}
      <Button type="submit" className="bg-[#0F6E56] hover:bg-[#0a5242]">Filtrar</Button>
      <Button type="button" variant="outline" onClick={handleReset}>Limpiar</Button>
    </form>
  )
}
