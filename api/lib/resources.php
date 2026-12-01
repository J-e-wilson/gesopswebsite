<?php
/**
 * Server-side mirror of src/admin/resources.ts. This file, not the frontend
 * config, is the actual security boundary: resource.php only ever touches a
 * table/column that appears here, regardless of what a request claims.
 */
function resourceConfig(): array {
  return [
    'carousel' => [
      'table' => 'carousel_slides',
      'fields' => ['image_url', 'alt_text'],
      'order_by' => 'sort_order',
    ],
    'board' => [
      'table' => 'board_members',
      'fields' => ['name', 'role', 'bio', 'photo_url', 'is_institution'],
      'booleans' => ['is_institution'],
      'order_by' => 'sort_order',
    ],
    'management-team' => [
      'table' => 'management_team',
      'fields' => ['name', 'role', 'bio', 'photo_url'],
      'order_by' => 'sort_order',
    ],
    'service-categories' => [
      'table' => 'service_provider_categories',
      'fields' => ['label', 'description'],
      'order_by' => 'sort_order',
    ],
    'service-providers' => [
      'table' => 'service_providers',
      'fields' => ['company_name', 'category_id'],
      'order_by' => 'sort_order',
    ],
    'district-representatives' => [
      'table' => 'district_representatives',
      'fields' => ['zone_name', 'rep_name', 'rep_phone', 'rep_email', 'note'],
      'order_by' => 'sort_order',
    ],
    'past-trustees' => [
      'table' => 'past_trustees',
      'fields' => ['name', 'role', 'appointed', 'exited'],
      'order_by' => 'sort_order',
    ],
    'annual-reports' => [
      'table' => 'annual_reports',
      'fields' => ['title', 'group_label', 'file_url', 'file_size_label', 'published_date'],
      'order_by' => 'sort_order',
    ],
    'member-engagement-reports' => [
      'table' => 'member_engagement_reports',
      'fields' => ['title', 'group_label', 'file_url', 'file_size_label', 'published_date'],
      'order_by' => 'sort_order',
    ],
    'forms' => [
      'table' => 'forms',
      'fields' => ['title', 'group_label', 'file_url', 'file_size_label'],
      'order_by' => 'sort_order',
    ],
    'news' => [
      'table' => 'news_articles',
      'fields' => ['title', 'slug', 'tag', 'published_date', 'summary', 'body', 'external_url'],
      'order_by' => 'sort_order',
    ],
  ];
}

/** Relation lookups the admin form needs (id -> label options for a select). Keyed by the same resource key as above, value is the *table* (already whitelisted, safe to query directly). */
function relationTables(): array {
  return [
    'service_provider_categories' => 'label',
  ];
}
