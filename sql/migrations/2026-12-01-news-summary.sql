-- Adds an optional one-or-two sentence summary to news articles, shown under
-- each title on the News list page. Safe to run once on an existing database.
ALTER TABLE news_articles ADD COLUMN summary VARCHAR(300) DEFAULT NULL AFTER published_date;
