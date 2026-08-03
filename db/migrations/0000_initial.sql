DO $$ BEGIN
  CREATE TYPE "reservation_status" AS ENUM ('pending', 'confirmed', 'cancelled', 'deleted');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "reservations" (
  "id"               serial          PRIMARY KEY,
  "first_name"       text            NOT NULL,
  "last_name"        text            NOT NULL,
  "phone"            text            NOT NULL,
  "email"            text,
  "date"             text            NOT NULL,
  "time"             text            NOT NULL,
  "guests"           integer         NOT NULL,
  "special_requests" text,
  "occasion"         text,
  "status"           "reservation_status" NOT NULL DEFAULT 'pending',
  "created_at"       timestamptz     NOT NULL DEFAULT now(),
  "updated_at"       timestamptz     NOT NULL DEFAULT now()
);
