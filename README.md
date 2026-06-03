## HR Management System

## Mysql Database Set Up

```
CREATE DATABASE IF NOT EXISTS edutainer_hrms
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE edutainer_hrms;

-- TABLE 1: employees
-- Main table for login and profile data

CREATE TABLE employees (
    id          INT           NOT NULL AUTO_INCREMENT,
    name        VARCHAR(150)  NOT NULL,
    email       VARCHAR(255)  NOT NULL,
    password    VARCHAR(255)  NOT NULL COMMENT 'Always store via password_hash()',
    phone       VARCHAR(20),
    department  VARCHAR(100)  COMMENT 'e.g. Web Development, Marketing',
    role        ENUM('admin','employee')  NOT NULL DEFAULT 'employee',
    status      ENUM('active','inactive') NOT NULL DEFAULT 'active'
                COMMENT 'Set to inactive instead of deleting',
    created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_employee_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Login and profile data for all staff';



-- TABLE 2: leave_types
-- Master list of leave categories

CREATE TABLE leave_types (
    id           INT          NOT NULL AUTO_INCREMENT,
    name         VARCHAR(100) NOT NULL COMMENT 'e.g. Casual Leave, Sick Leave, Loss of Pay',
    default_days INT          NOT NULL DEFAULT 0 COMMENT 'Days granted per year',

    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Leave category definitions';



-- TABLE 3: leave_balances
-- Per-employee leave quota and usage tracker

CREATE TABLE leave_balances (
    id              INT NOT NULL AUTO_INCREMENT,
    emp_id          INT NOT NULL,
    leave_type_id   INT NOT NULL,
    total_days      INT NOT NULL DEFAULT 0 COMMENT 'Quota assigned for the year',
    used_days       INT NOT NULL DEFAULT 0 COMMENT 'Incremented on approval',
    remaining_days  INT NOT NULL DEFAULT 0 COMMENT 'Can also be derived: total_days - used_days',

    PRIMARY KEY (id),
    UNIQUE KEY uq_balance_emp_type (emp_id, leave_type_id),

    CONSTRAINT fk_lb_employee
        FOREIGN KEY (emp_id)
        REFERENCES employees(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,

    CONSTRAINT fk_lb_leave_type
        FOREIGN KEY (leave_type_id)
        REFERENCES leave_types(id)
        ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Annual leave quota per employee per type';



-- TABLE 4: leave_applications
-- Individual leave requests submitted by employees

CREATE TABLE leave_applications (
    id            INT       NOT NULL AUTO_INCREMENT,
    emp_id        INT       NOT NULL,
    leave_type_id INT       NOT NULL,
    start_date    DATE      NOT NULL,
    end_date      DATE      NOT NULL,
    total_days    INT       NOT NULL COMMENT 'Calculated by PHP/React before insert',
    reason        TEXT,
    status        ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
    applied_on    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    CONSTRAINT fk_la_employee
        FOREIGN KEY (emp_id)
        REFERENCES employees(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,

    CONSTRAINT fk_la_leave_type
        FOREIGN KEY (leave_type_id)
        REFERENCES leave_types(id)
        ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Leave requests submitted by employees';



-- TABLE 5: attendance
-- Daily clock-in / clock-out log

CREATE TABLE attendance (
    id             INT  NOT NULL AUTO_INCREMENT,
    emp_id         INT  NOT NULL,
    date           DATE NOT NULL,
    check_in_time  TIME NULL     COMMENT 'NULL until employee clocks in',
    check_out_time TIME NULL     COMMENT 'NULL until employee clocks out',
    status         ENUM('present','absent','half_day') NOT NULL DEFAULT 'absent',

    PRIMARY KEY (id),
    UNIQUE KEY uq_attendance_emp_date (emp_id, date) COMMENT 'One record per employee per day',

    CONSTRAINT fk_att_employee
        FOREIGN KEY (emp_id)
        REFERENCES employees(id)
        ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Daily attendance log';



-- SEED DATA — leave_types (safe to run once)

INSERT INTO leave_types (name, default_days) VALUES
    ('Casual Leave',  12),
    ('Sick Leave',    10),
    ('Loss of Pay',    0);
```
