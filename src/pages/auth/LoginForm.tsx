import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLogin } from '@/lib/hooks/mutations/useAuthMutations'
import { loginSchema, type LoginFormData } from '@/lib/schemas/auth/loginSchema'

export default function LoginForm() {
  const { mutate: login, isPending } = useLogin()
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
  })

  const onSubmit = (data: LoginFormData) => {
    login(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="john.doe@example.com"
          {...register('email')}
          disabled={isPending}
          className={`
            transition-all duration-200
            ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-primary'}
          `}
        />
        {errors.email && (
          <p className="text-sm text-red-500 font-medium">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-sm font-medium text-gray-700">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register('password')}
          disabled={isPending}
          className={`
            transition-all duration-200
            ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-primary'}
          `}
        />
        {errors.password && (
          <p className="text-sm text-red-500 font-medium">{errors.password.message}</p>
        )}
      </div>

      <Button 
        type="submit" 
        className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-2.5 transition-colors duration-200" 
        disabled={isPending}
      >
        {isPending ? 'Logging in...' : 'Log In'}
      </Button>
    </form>
  )
}
