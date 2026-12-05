'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Mail, Lock, User, Loader2 } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      router.push('/account')
    }, 600)
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary-400 rounded flex items-center justify-center font-mono font-bold text-steel-900 mx-auto mb-4">AP</div>
          <h1 className="text-2xl font-bold">Create account</h1>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">Full name</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-steel-400" />
              <input required className="input-base pl-9" placeholder="John Doe" />
            </div>
          </div>
          <div>
            <label className="label">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-steel-400" />
              <input type="email" required className="input-base pl-9" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="label">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-steel-400" />
              <input type="password" required className="input-base pl-9" placeholder="••••••••" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />} Create account
          </button>
        </form>
        <div className="text-center text-sm text-steel-500 mt-6">
          Already have an account? <Link href="/auth/login" className="text-primary-500 font-medium">Sign in</Link>
        </div>
      </div>
    </div>
  )
}
