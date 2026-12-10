-- ============================================================================
-- One-time DBA setup script for Oracle 26ai Free (FREEPDB1)
-- Run as SYS / SYSTEM connected to FREEPDB1 (e.g., sqlplus sys/<pwd>@localhost:1521/FREEPDB1 as sysdba)
-- ============================================================================

ALTER SESSION SET CONTAINER = FREEPDB1;

-- Create dedicated application schema user
-- Replace the password below (or set your own strong password matching KUMBH_DB_PASSWORD)
CREATE USER kumbh_support IDENTIFIED BY "KumbhSupport2027#"
  DEFAULT TABLESPACE USERS
  TEMPORARY TABLESPACE TEMP
  QUOTA UNLIMITED ON USERS;

-- Minimum required privileges for Spring Boot + Flyway
GRANT CREATE SESSION TO kumbh_support;
GRANT CREATE TABLE TO kumbh_support;
GRANT CREATE SEQUENCE TO kumbh_support;
GRANT CREATE VIEW TO kumbh_support;
GRANT CREATE PROCEDURE TO kumbh_support;
GRANT CREATE TRIGGER TO kumbh_support;
GRANT CREATE TYPE TO kumbh_support;
GRANT CREATE SYNONYM TO kumbh_support;

-- Verify user creation
SELECT username, account_status, default_tablespace
FROM dba_users
WHERE username = 'KUMBH_SUPPORT';
