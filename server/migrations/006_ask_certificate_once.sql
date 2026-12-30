-- The certificate pop-up opens by itself once per account.
ALTER TABLE profiles ADD COLUMN asked_certificate boolean NOT NULL DEFAULT false;
