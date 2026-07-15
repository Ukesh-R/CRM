import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as customerApi from '@/api/customer'
import type { ListCustomersOptions } from '@/api/customer'
import type { Customer } from '@/types/customer'

export function useCustomers(options: ListCustomersOptions) {
  return useQuery({
    queryKey: ['customers', options],
    queryFn: () => customerApi.listCustomers(options),
    placeholderData: (prev) => prev,
  })
}

export function useCustomer(id: string | undefined) {
  return useQuery({
    queryKey: ['customer', id],
    queryFn: () => customerApi.getCustomerById(id!),
    enabled: Boolean(id),
  })
}

export function useCustomerMutations() {
  const queryClient = useQueryClient()

  function invalidate() {
    void queryClient.invalidateQueries({ queryKey: ['customers'] })
    void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
  }

  const create = useMutation({
    mutationFn: customerApi.createCustomer,
    onSuccess: () => {
      invalidate()
      toast.success('Customer created.')
    },
    onError: () => toast.error('Could not create customer.'),
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<customerApi.CustomerInput> }) =>
      customerApi.updateCustomer(id, input),
    onSuccess: (customer: Customer) => {
      invalidate()
      void queryClient.invalidateQueries({ queryKey: ['customer', customer.id] })
      toast.success('Customer updated.')
    },
    onError: () => toast.error('Could not update customer.'),
  })

  const remove = useMutation({
    mutationFn: customerApi.deleteCustomer,
    onSuccess: () => {
      invalidate()
      toast.success('Customer deleted.')
    },
    onError: () => toast.error('Could not delete customer.'),
  })

  return { create, update, remove }
}
