create table if not exists public.erp_snapshots (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null default '{}'::jsonb,
 revision bigint not null default 0,
 updated_at timestamptz not null default now()
);
alter table public.erp_snapshots enable row level security;
revoke all on public.erp_snapshots from anon;
grant select on public.erp_snapshots to authenticated;
create policy "Read own ERP" on public.erp_snapshots for select to authenticated using (owner_id = (select auth.uid()));
create or replace function public.save_erp_snapshot(expected_revision bigint, new_payload jsonb)
returns bigint language plpgsql security definer set search_path = '' as $$
declare v_revision bigint;
begin
 if auth.uid() is null then raise exception 'Not authenticated'; end if;
 if pg_catalog.pg_column_size(new_payload) > 5000000 then raise exception 'ERP snapshot exceeds 5MB'; end if;
 insert into public.erp_snapshots(owner_id,payload,revision) values(auth.uid(),new_payload,1)
 on conflict(owner_id) do update set payload=excluded.payload, revision=public.erp_snapshots.revision+1, updated_at=now()
 where public.erp_snapshots.revision=expected_revision
 returning revision into v_revision;
 if v_revision is null then raise exception 'Sync conflict: reload latest data before editing'; end if;
 return v_revision;
end; $$;
revoke all on function public.save_erp_snapshot(bigint,jsonb) from public,anon;
grant execute on function public.save_erp_snapshot(bigint,jsonb) to authenticated;
