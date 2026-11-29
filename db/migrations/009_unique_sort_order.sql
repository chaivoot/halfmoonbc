-- 007 merged Young/Adult into the puppy category, so several dogs now share a
-- sort_order and their relative order (and the up/down arrows) is unpredictable.
-- Renumber each category 1..n, keeping today's displayed order: highest on top.
with ranked as (
  select id,
         row_number() over (
           partition by category
           order by array_position(array['available','reserved','none','homed'], coalesce(status, 'none')) desc,
                    sort_order, created_at, id
         ) as n
  from dogs
)
update dogs d set sort_order = r.n from ranked r where r.id = d.id;
