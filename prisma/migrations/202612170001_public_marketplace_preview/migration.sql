-- Expose a small, read-only crop/quantity/price/location projection for homepage cards.
-- This never returns a farmer profile, contact detail, private locality, offers, or order data.
create or replace function public.public_marketplace_preview(p_limit integer default 6)
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select coalesce(jsonb_agg(preview.item), '[]'::jsonb)
  from (
    select jsonb_build_object(
      'id', listing.id,
      'crop', crop.name,
      'category', category.name,
      'quantity', listing.quantity,
      'unit', listing.unit,
      'price', listing.price,
      'quality', listing.quality,
      'available_on', listing.available_on,
      'district', district.name
    ) as item
    from public.produce_listings as listing
    join public.crops as crop on crop.id = listing.crop_id
    join public.crop_categories as category on category.id = crop.category_id
    join public.districts as district on district.id = listing.district_id
    where listing.status = 'active' and listing.quantity > 0
    order by listing.created_at desc
    limit greatest(1, least(coalesce(p_limit, 6), 6))
  ) as preview;
$$;

revoke all on function public.public_marketplace_preview(integer) from public;
grant execute on function public.public_marketplace_preview(integer) to farmsave_anonymous, farmsave_authenticated;
