create policy "hk_users_manage_own_carts"
on public.docs
for all
to authenticated
using (
  col = 'carts'
  and id = (select auth.uid()::text)
)
with check (
  col = 'carts'
  and id = (select auth.uid()::text)
  and data ->> 'uid' = (select auth.uid()::text)
);
